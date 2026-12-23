const ONE_DAY = 24 * 60 * 60 * 1000

export function getToday() {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth(), now.getDate())
}

// The time is added so that the date is read in the user's own time zone
// and cannot move to the previous day.
function toDate(date) {
  return new Date(`${date}T00:00:00`)
}

// "2026-12-28" becomes "28 Dec 2026".
export function formatDate(date) {
  return toDate(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

// 0 means today, 3 means in three days and -2 means two days ago.
// Rounding handles days that are 23 or 25 hours long when the clocks change.
export function daysUntil(date) {
  return Math.round((toDate(date) - getToday()) / ONE_DAY)
}

// Completes a sentence that starts with "due", for example "due in 5 days".
export function describeDue(date) {
  const days = daysUntil(date)
  if (days < -1) return `${-days} days ago`
  if (days === -1) return 'yesterday'
  if (days === 0) return 'today'
  if (days === 1) return 'tomorrow'
  return `in ${days} days`
}
