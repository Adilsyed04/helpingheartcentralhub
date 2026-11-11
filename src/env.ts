export function readEnvironment(env: NodeJS.ProcessEnv) {
  const rawPort = env.PORT ?? '3000'
  const port = Number(rawPort)
  if (!/^\d+$/.test(rawPort) || !Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be an integer from 1 through 65535.')
  }

  const mode = env.NODE_ENV ?? 'development'
  if (mode !== 'development' && mode !== 'test' && mode !== 'production') {
    throw new Error('NODE_ENV must be development, test, or production.')
  }

  return { port, mode }
}
