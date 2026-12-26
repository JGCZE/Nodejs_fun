import type { ErrorRequestHandler, RequestHandler } from 'express'

export const notFoundHandler: RequestHandler = (_req, res) => {
  res.status(404).json({ error: 'Not found' })
}

// Client errors raised by Express itself (e.g. malformed JSON) carry a 4xx status.
const getClientErrorStatus = (error: unknown): number | undefined => {
  if (error instanceof Error && 'status' in error && typeof error.status === 'number') {
    return error.status >= 400 && error.status < 500 ? error.status : undefined
  }
  return undefined
}

// Express recognises an error handler by its four parameters.
export const errorHandler: ErrorRequestHandler = (error: unknown, _req, res, next) => {
  if (res.headersSent) {
    next(error)
    return
  }

  const clientStatus = getClientErrorStatus(error)
  if (clientStatus !== undefined) {
    res.status(clientStatus).json({ error: 'Bad request' })
    return
  }

  // Log the details, but never send them to the client.
  console.error(error)
  res.status(500).json({ error: 'Internal server error' })
}
