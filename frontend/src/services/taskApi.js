// Every request to the Express API goes through this file.
const API_URL = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, '')

// Carries the backend's message, status code and field errors to the interface.
export class ApiError extends Error {
  constructor(message, status = 0, fieldErrors = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.fieldErrors = fieldErrors
  }
}

async function request(path, options = {}) {
  if (!API_URL) throw new ApiError('The API address is not configured (VITE_API_URL).')

  let response
  try {
    response = await fetch(`${API_URL}/api/tasks${path}`, {
      ...options,
      headers: options.body ? { 'Content-Type': 'application/json' } : undefined,
    })
  } catch (error) {
    // fetch only throws when no response was received at all.
    console.error('Network request failed:', error)
    throw new ApiError('Cannot reach the server. Check your connection and try again.')
  }

  let result
  try {
    result = await response.json()
  } catch (error) {
    console.error('Response was not valid JSON:', error)
    throw new ApiError('The server sent an unexpected response. Please try again.', response.status)
  }

  if (!response.ok || !result.success) {
    throw new ApiError(
      result.message || 'Something went wrong. Please try again.',
      response.status,
      result.errors,
    )
  }

  return result.data
}

export function getTasks() {
  return request('')
}

export function getTask(id) {
  return request(`/${id}`)
}

export function createTask(data) {
  return request('', { method: 'POST', body: JSON.stringify(data) })
}

export function updateTask(id, data) {
  return request(`/${id}`, { method: 'PUT', body: JSON.stringify(data) })
}

export function updateTaskStatus(id, status) {
  return request(`/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) })
}

export function deleteTask(id) {
  return request(`/${id}`, { method: 'DELETE' })
}
