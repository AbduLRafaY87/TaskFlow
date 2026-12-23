import { PRIORITIES, STATUSES } from './taskOptions.js'

// Returns an object of messages by field name. It is empty when the form is valid.
// The backend repeats these checks because browser validation can be bypassed.
export function validateTask(values) {
  const errors = {}

  if (!values.title.trim()) errors.title = 'Title is required'
  if (!values.description.trim()) errors.description = 'Description is required'
  if (!PRIORITIES.includes(values.priority)) errors.priority = 'Choose a priority'
  if (!STATUSES.includes(values.status)) errors.status = 'Choose a status'

  // A date input gives an empty string for an incomplete or impossible date.
  if (!values.dueDate) errors.dueDate = 'A valid due date is required'
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(values.dueDate)) {
    errors.dueDate = 'Enter the year with four digits'
  }

  return errors
}
