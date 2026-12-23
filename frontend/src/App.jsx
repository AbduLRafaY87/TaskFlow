import { useCallback, useEffect, useRef, useState } from 'react'
import Button from './components/Button.jsx'
import ConfirmDialog from './components/ConfirmDialog.jsx'
import EmptyState from './components/EmptyState.jsx'
import ErrorState from './components/ErrorState.jsx'
import FilterBar from './components/FilterBar.jsx'
import Header from './components/Header.jsx'
import LoadingState from './components/LoadingState.jsx'
import Overview from './components/Overview.jsx'
import TaskForm from './components/TaskForm.jsx'
import TaskList from './components/TaskList.jsx'
import Timeline from './components/Timeline.jsx'
import Toast from './components/Toast.jsx'
import { createTask, deleteTask, getTasks, updateTask, updateTaskStatus } from './services/taskApi.js'

const NO_FILTERS = { search: '', status: 'All', priority: 'All' }

function App() {
  const [tasks, setTasks] = useState([])
  const [loadState, setLoadState] = useState('loading') // 'loading', 'ready' or 'error'
  const [loadError, setLoadError] = useState('')
  const [loadAttempt, setLoadAttempt] = useState(1)
  const [filters, setFilters] = useState(NO_FILTERS)
  const [form, setForm] = useState(null) // null when closed, or { task } where task is null for a new one
  const [taskToDelete, setTaskToDelete] = useState(null)
  const [busyTaskIds, setBusyTaskIds] = useState([])
  const togglingIds = useRef(new Set()) // Blocks a second click immediately
  const movedTaskId = useRef(null)
  const [toast, setToast] = useState(null)

  // Runs when the page first opens, and again when Retry changes loadAttempt.
  useEffect(() => {
    let ignore = false // Prevents an outdated response from changing the page

    async function loadTasks() {
      try {
        const data = await getTasks()
        if (ignore) return
        setTasks(data)
        setLoadState('ready')
      } catch (error) {
        if (ignore) return
        setLoadError(error.message)
        setLoadState('error')
      }
    }

    loadTasks()
    return () => {
      ignore = true
    }
  }, [loadAttempt])

  // A toggled card moves to the other column, which would lose the keyboard position.
  // This runs after the list is redrawn and puts the focus back on the same card.
  useEffect(() => {
    if (movedTaskId.current && document.activeElement === document.body) {
      document.getElementById(`toggle-${movedTaskId.current}`)?.focus({ preventScroll: true })
    }
    movedTaskId.current = null
  }, [tasks])

  function handleRetry() {
    setLoadState('loading')
    setLoadAttempt(loadAttempt + 1)
  }

  const closeToast = useCallback(() => setToast(null), [])

  function replaceTask(updatedTask) {
    setTasks((current) => current.map((task) => (task.id === updatedTask.id ? updatedTask : task)))
  }

  // If the API call fails, the error goes to TaskForm, which shows it and stays open.
  async function handleSave(values) {
    if (form.task) {
      replaceTask(await updateTask(form.task.id, values))
      setToast({ type: 'success', message: 'Task updated' })
    } else {
      const newTask = await createTask(values)
      setTasks((current) => [newTask, ...current])
      setToast({ type: 'success', message: 'Task added' })
    }
    setForm(null)
  }

  // If the API call fails, the error goes to ConfirmDialog and the task stays in the list.
  async function handleDelete(task) {
    try {
      await deleteTask(task.id)
    } catch (error) {
      // 404 means it was already deleted, for example in another tab, so remove it here too.
      if (error.status !== 404) throw error
    }
    setTasks((current) => current.filter((item) => item.id !== task.id))
    setTaskToDelete(null)
    setToast({ type: 'success', message: 'Task deleted' })
  }

  async function handleToggle(task) {
    if (togglingIds.current.has(task.id)) return
    togglingIds.current.add(task.id)
    setBusyTaskIds((current) => [...current, task.id])

    try {
      const updatedTask = await updateTaskStatus(task.id, task.status === 'Done' ? 'Pending' : 'Done')
      replaceTask(updatedTask)
      movedTaskId.current = task.id
      setToast({ type: 'success', message: `Task marked as ${updatedTask.status.toLowerCase()}` })
    } catch (error) {
      setToast({ type: 'error', message: `Status not changed. ${error.message}` })
    } finally {
      togglingIds.current.delete(task.id)
      setBusyTaskIds((current) => current.filter((id) => id !== task.id))
    }
  }

  // Filtering only changes what is displayed. "tasks" always keeps every record.
  const searchText = filters.search.trim().toLowerCase()
  const visibleTasks = tasks.filter(
    (task) =>
      task.title.toLowerCase().includes(searchText) &&
      (filters.status === 'All' || task.status === filters.status) &&
      (filters.priority === 'All' || task.priority === filters.priority),
  )

  function openEditForm(task) {
    setForm({ task })
  }

  function renderTasks() {
    if (loadState === 'loading') return <LoadingState />
    if (loadState === 'error') return <ErrorState message={loadError} onRetry={handleRetry} />

    if (tasks.length === 0) {
      return (
        <EmptyState title="No tasks yet" message="Add your first task to start planning your work.">
          <Button onClick={() => setForm({ task: null })}>Add your first task</Button>
        </EmptyState>
      )
    }

    return (
      <>
        <Timeline tasks={tasks} onEdit={openEditForm} />

        <section className="space-y-6 pt-4" aria-labelledby="tasks-title">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <h2 id="tasks-title" className="text-3xl font-bold tracking-tight">
                My Tasks
              </h2>
              <p className="mt-1 text-sm text-muted" aria-live="polite">
                Showing {visibleTasks.length} of {tasks.length} tasks
              </p>
            </div>
            <FilterBar filters={filters} onChange={setFilters} />
          </div>

          {visibleTasks.length > 0 ? (
            <TaskList
              tasks={visibleTasks}
              statusFilter={filters.status}
              busyTaskIds={busyTaskIds}
              onToggle={handleToggle}
              onEdit={openEditForm}
              onDelete={setTaskToDelete}
            />
          ) : (
            <EmptyState title="No matching tasks" message="No task matches your search and filters.">
              <Button onClick={() => setFilters(NO_FILTERS)}>Clear filters</Button>
            </EmptyState>
          )}
        </section>
      </>
    )
  }

  return (
    <div className="min-h-screen bg-page text-ink">
      <Header />

      <main className="mx-auto max-w-6xl space-y-6 px-4 pb-28 sm:px-6">
        <Overview tasks={tasks} loadState={loadState} onAdd={() => setForm({ task: null })} />
        {renderTasks()}
      </main>

      {form && <TaskForm task={form.task} onSave={handleSave} onClose={() => setForm(null)} />}
      {taskToDelete && (
        <ConfirmDialog
          task={taskToDelete}
          onConfirm={handleDelete}
          onClose={() => setTaskToDelete(null)}
        />
      )}
      <Toast toast={toast} onClose={closeToast} />
    </div>
  )
}

export default App
