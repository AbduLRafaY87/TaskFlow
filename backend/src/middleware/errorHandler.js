// Runs when no route matched the request.
export function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl.split('?')[0]}`,
  })
}

// Every error passed to next(error) ends here.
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

  // Other problems Express finds in the request itself, such as a body that is too large.
  if (err.status >= 400 && err.status < 500) {
    return res.status(400).json({
      success: false,
      message: 'The request is invalid or too large',
    })
  }

  // Log the details on the server, but never send them to the client.
  console.error(`${req.method} ${req.path} failed:`, err.code || '', err.stack || err.message)
  res.status(500).json({
    success: false,
    message: 'Something went wrong on the server. Please try again later.',
  })
}
