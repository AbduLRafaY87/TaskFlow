export function getHealth(req, res) {
  res.status(200).json({
    success: true,
    message: 'TaskFlow API is running',
    data: { status: 'ok', timestamp: new Date().toISOString() },
  })
}
