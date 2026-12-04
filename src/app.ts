import express, { type ErrorRequestHandler } from 'express'

export function createApp() {
  const app = express()
  app.disable('x-powered-by')

  // This probe reports whether the HTTP process is responding.
  app.get('/api/health', (_request, response) => {
    response.status(200).json({ data: { status: 'ok' } })
  })

  app.use(express.json({ limit: '100kb' }))
  app.use((_request, response) => {
    response.status(404).json({
      error: { code: 'NOT_FOUND', message: 'Endpoint not found.', details: [] },
    })
  })
  app.use(handleError)

  return app
}

const handleError: ErrorRequestHandler = (error, _request, response, next) => {
  if (response.headersSent) {
    next(error)
    return
  }

  const type = (error as { type?: string } | null)?.type
  if (type === 'entity.parse.failed') {
    response.status(400).json({
      error: { code: 'BAD_REQUEST', message: 'Malformed JSON body.', details: [] },
    })
    return
  }
  if (type === 'entity.too.large') {
    response.status(413).json({
      error: { code: 'PAYLOAD_TOO_LARGE', message: 'Request body is too large.', details: [] },
    })
    return
  }
  if (type === 'charset.unsupported' || type === 'encoding.unsupported') {
    response.status(415).json({
      error: { code: 'UNSUPPORTED_MEDIA_TYPE', message: 'Unsupported request encoding.', details: [] },
    })
    return
  }

  console.error('Unexpected request error:', error)
  response.status(500).json({
    error: { code: 'INTERNAL_ERROR', message: 'An unexpected error occurred.', details: [] },
  })
}
