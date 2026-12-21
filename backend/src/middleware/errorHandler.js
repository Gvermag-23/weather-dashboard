export function notFoundHandler(_req, res) {
  res.status(404).json({ message: 'Route not found.', code: 'NOT_FOUND' })
}

export function errorHandler(err, _req, res, _next) {
  const status = typeof err.status === 'number' ? err.status : 500
  const message = status >= 500 ? 'Internal server error.' : err.message || 'Request failed.'
  const code = err.code || (status >= 500 ? 'INTERNAL_ERROR' : 'REQUEST_FAILED')

  if (status >= 500) {
    console.error(err)
  }

  res.status(status).json({ message, code })
}
