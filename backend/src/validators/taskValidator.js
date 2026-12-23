const PRIORITIES = ['Low', 'Medium', 'High']
const STATUSES = ['Pending', 'Done']
const EDITABLE_FIELDS = ['title', 'description', 'priority', 'dueDate', 'status']

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

// Each check returns an error message, or null when the value is valid.
function checkText(value, label) {
  if (typeof value !== 'string') return `${label} must be a string`
  if (value.trim() === '') return `${label} is required`
  // PostgreSQL text cannot store the null character.
  if (value.includes('\0')) return `${label} contains an invalid character`
  return null
}

function checkOption(value, label, options) {
  return options.includes(value) ? null : `${label} must be one of: ${options.join(', ')}`
}

function checkDate(value) {
  const message = 'dueDate must be a real calendar date in YYYY-MM-DD format'
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return message
  if (value.startsWith('0000')) return message // PostgreSQL has no year 0

  // JavaScript turns 2026-02-30 into 2 March, so check that the date did not change.
  const date = new Date(`${value}T00:00:00Z`)
  const isReal = !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
  return isReal ? null : message
}

const checks = {
  title: (value) => checkText(value, 'title'),
  description: (value) => checkText(value, 'description'),
  priority: (value) => checkOption(value, 'priority', PRIORITIES),
  dueDate: checkDate,
  status: (value) => checkOption(value, 'status', STATUSES),
}

// Returns { errors, values }. "errors" is empty when the body is valid.
function checkTask(body, requiredFields) {
  if (body === null || typeof body !== 'object' || Array.isArray(body)) {
    return { errors: { body: 'Request body must be a JSON object' }, values: {} }
  }

  const errors = {}
  const values = {}

  for (const field of Object.keys(body)) {
    if (!EDITABLE_FIELDS.includes(field)) errors[field] = `${field} is not an allowed field`
  }

  for (const field of EDITABLE_FIELDS) {
    if (body[field] === undefined) {
      if (requiredFields.includes(field)) errors[field] = `${field} is required`
      continue
    }

    const error = checks[field](body[field])
    if (error) errors[field] = error
    else values[field] = body[field].trim()
  }

  if (Object.keys(errors).length === 0 && Object.keys(values).length === 0) {
    errors.body = 'Provide at least one field to update'
  }

  return { errors, values }
}

// Creates middleware that stops invalid bodies and passes clean values to the controller.
function validateBody(requiredFields) {
  return (req, res, next) => {
    const { errors, values } = checkTask(req.body, requiredFields)

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ success: false, message: 'Validation failed', errors })
    }

    req.taskData = values
    next()
  }
}

export const validateCreate = validateBody(['title', 'description', 'priority', 'dueDate'])
export const validateReplace = validateBody(EDITABLE_FIELDS)
export const validatePatch = validateBody([])

export function validateId(req, res, next) {
  if (!UUID_PATTERN.test(req.params.id)) {
    return res.status(400).json({ success: false, message: 'Task ID must be a valid UUID' })
  }
  next()
}
