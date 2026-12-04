import assert from 'node:assert/strict'
import { once } from 'node:events'
import { test } from 'node:test'
import type { AddressInfo } from 'node:net'
import { createApp } from '../src/app.js'
import { readEnvironment } from '../src/env.js'

test('the API responds to health and returns consistent errors', async (t) => {
  const server = createApp().listen(0, '127.0.0.1')
  t.after(() => new Promise<void>((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve())
  }))
  await once(server, 'listening')
  const { port } = server.address() as AddressInfo
  const base = `http://127.0.0.1:${port}`

  const health = await fetch(`${base}/api/health`)
  assert.equal(health.status, 200)
  assert.deepEqual(await health.json(), { data: { status: 'ok' } })

  const missing = await fetch(`${base}/api/missing`)
  assert.equal(missing.status, 404)
  assert.deepEqual(await missing.json(), {
    error: { code: 'NOT_FOUND', message: 'Endpoint not found.', details: [] },
  })

  const malformed = await fetch(`${base}/api/missing`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{"month":',
  })
  assert.equal(malformed.status, 400)
  assert.deepEqual(await malformed.json(), {
    error: { code: 'BAD_REQUEST', message: 'Malformed JSON body.', details: [] },
  })
})

test('environment validation rejects invalid startup settings', () => {
  assert.deepEqual(readEnvironment({}), { port: 3000, mode: 'development' })
  assert.deepEqual(readEnvironment({ PORT: '4500', NODE_ENV: 'test' }), { port: 4500, mode: 'test' })
  for (const port of ['0', '65536', '3000.5', 'hello', '']) {
    assert.throws(() => readEnvironment({ PORT: port }), /PORT must be/)
  }
  assert.throws(() => readEnvironment({ NODE_ENV: 'staging' }), /NODE_ENV must be/)
})
