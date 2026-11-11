import { createApp } from './app.js'
import { readEnvironment } from './env.js'

try {
  const { port, mode } = readEnvironment(process.env)
  const server = createApp().listen(port, () => {
    console.log(`Helping Heart API listening on port ${port} (${mode})`)
  })
  server.on('error', (error) => {
    console.error(`Could not start Helping Heart API: ${error.message}`)
    process.exitCode = 1
  })
} catch (error) {
  console.error(error instanceof Error ? error.message : 'Startup failed.')
  process.exitCode = 1
}
