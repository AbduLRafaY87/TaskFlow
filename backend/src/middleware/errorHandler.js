// Runs when no route matched the request.
export function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.path}`,
  })
}

// Express recognises an error handler by its four parameters, so "next" must stay.
export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err)

  // Raised by express.json() when the request body is not valid JSON.
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      success: false,
      message: 'Request body contains invalid JSON',
    })
  }

  // Log the details on the server, but never send them to the client.
  console.error(err)
  res.status(500).json({ success: false, message: 'Internal server error' })
}
