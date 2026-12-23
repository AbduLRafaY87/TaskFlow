// Run with: npm test
// Starts the real server and sends requests to it, using the database in backend/.env.
// It creates one temporary task and always deletes it at the end.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { after, before, test } from 'node:test'
import { fileURLToPath } from 'node:url'

const PORT = 5055
const ERROR_TEST_PORT = 5056
const MISSING_ID = '00000000-0000-4000-8000-000000000000'
const backendFolder = fileURLToPath(new URL('..', import.meta.url))

const newTask = {
  title: 'Automated test task',
  description: 'Temporary task that is deleted after the test',
  priority: 'High',
  dueDate: '2026-12-30',
}

let server
let taskId

// Starts the backend as a separate process and waits until it is listening.
function startServer(port, extraEnv = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ['src/server.js'], {
      cwd: backendFolder,
      env: { ...process.env, PORT: String(port), ...extraEnv },
    })
    let output = ''
    child.stdout.on('data', (text) => {
      output += text
      if (output.includes('listening')) resolve(child)
    })
    child.stderr.on('data', (text) => (output += text))
    child.on('exit', () => reject(new Error(`Server stopped before it was ready:\n${output}`)))
  })
}

function stopServer(child) {
  return new Promise((resolve) => {
    child.on('exit', resolve)
    child.kill()
  })
}

async function send(method, path, body, port = PORT) {
  const response = await fetch(`http://localhost:${port}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  return { status: response.status, body: await response.json() }
}

before(async () => {
  server = await startServer(PORT)
})

after(async () => {
  // Clean up even when a test failed before the delete step.
  if (taskId) await send('DELETE', `/api/tasks/${taskId}`)
  if (server) await stopServer(server)
})

test('health endpoint returns 200', async () => {
  const { status, body } = await send('GET', '/api/health')
  assert.equal(status, 200)
  assert.equal(body.data.status, 'ok')
})

test('creates a task with 201 and default status Pending', async () => {
  const { status, body } = await send('POST', '/api/tasks', newTask)
  taskId = body.data?.id
  assert.equal(status, 201)
  assert.equal(body.data.status, 'Pending')
  assert.equal(body.data.dueDate, newTask.dueDate)
})

test('lists the new task', async () => {
  const { status, body } = await send('GET', '/api/tasks')
  assert.equal(status, 200)
  assert.ok(body.data.some((task) => task.id === taskId))
})

test('rejects invalid tasks with 400', async () => {
  const invalidTasks = {
    title: { ...newTask, title: undefined },
    description: { ...newTask, description: '   ' },
    priority: { ...newTask, priority: 'Urgent' },
    dueDate: { ...newTask, dueDate: '2026-02-30' },
    status: { ...newTask, status: 'Started' },
  }
  for (const [field, task] of Object.entries(invalidTasks)) {
    const { status, body } = await send('POST', '/api/tasks', task)
    assert.equal(status, 400, field)
    assert.ok(body.errors[field], field)
  }
})

test('replaces a task with PUT', async () => {
  const changes = { ...newTask, title: 'Replaced title', status: 'Done' }
  const { status, body } = await send('PUT', `/api/tasks/${taskId}`, changes)
  assert.equal(status, 200)
  assert.equal(body.data.title, 'Replaced title')
})

test('changes only the status with PATCH', async () => {
  const { status, body } = await send('PATCH', `/api/tasks/${taskId}`, { status: 'Pending' })
  assert.equal(status, 200)
  assert.equal(body.data.status, 'Pending')
  assert.equal(body.data.title, 'Replaced title')
})

test('returns 400 for a malformed ID and 404 for a missing task', async () => {
  assert.equal((await send('GET', '/api/tasks/not-a-uuid')).status, 400)
  assert.equal((await send('GET', `/api/tasks/${MISSING_ID}`)).status, 404)
  assert.equal((await send('PATCH', `/api/tasks/${MISSING_ID}`, { status: 'Done' })).status, 404)
  assert.equal((await send('DELETE', `/api/tasks/${MISSING_ID}`)).status, 404)
})

test('keeps the task after the backend restarts', async () => {
  await stopServer(server)
  server = await startServer(PORT)
  const { status, body } = await send('GET', `/api/tasks/${taskId}`)
  assert.equal(status, 200)
  assert.equal(body.data.title, 'Replaced title')
})

test('returns a safe 500 when the database rejects the request', async () => {
  // This second server has a fake key, so it can never reach the real data.
  const brokenServer = await startServer(ERROR_TEST_PORT, {
    SUPABASE_SERVICE_ROLE_KEY: 'sb_secret_fake_key_for_testing',
  })
  try {
    const { status, body } = await send('GET', '/api/tasks', undefined, ERROR_TEST_PORT)
    assert.equal(status, 500)
    assert.deepEqual(body, {
      success: false,
      message: 'Something went wrong on the server. Please try again later.',
    })
  } finally {
    await stopServer(brokenServer)
  }
})

test('deletes the task, and a second request returns 404', async () => {
  assert.equal((await send('DELETE', `/api/tasks/${taskId}`)).status, 200)
  assert.equal((await send('GET', `/api/tasks/${taskId}`)).status, 404)
  taskId = undefined
})
