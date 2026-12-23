// "2026-12-28" becomes "28 Dec 2026". The time is added so that the date is read
// in the user's own time zone and cannot move to the previous day.
export function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

// Dates in YYYY-MM-DD format can be compared as text.
export function isOverdue(task) {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const today = `${now.getFullYear()}-${month}-${day}`
  return task.status === 'Pending' && task.dueDate < today
}
