import { STATUSES } from '../utils/taskOptions.js'
import TaskCard from './TaskCard.jsx'

// Shows one column for each status, or a single wide column when a status is selected.
function TaskList({ tasks, statusFilter, busyTaskIds, onToggle, onEdit, onDelete }) {
  const isFiltered = statusFilter !== 'All'
  const columns = isFiltered ? [statusFilter] : STATUSES

  return (
    <div className={`grid items-start gap-x-8 gap-y-10 ${isFiltered ? '' : 'lg:grid-cols-2'}`}>
      {columns.map((status) => {
        const columnTasks = tasks.filter((task) => task.status === status)

        return (
          <section key={status} aria-label={`${status} tasks`} className="min-w-0">
            <h3 className="mb-4 flex items-baseline gap-2 text-lg font-semibold">
              {status}
              <span className="font-normal text-muted tabular-nums">{columnTasks.length}</span>
            </h3>

            {columnTasks.length === 0 ? (
              <p className="rounded-3xl border-2 border-dashed border-line px-5 py-8 text-center text-sm text-muted">
                {status === 'Done' ? 'Finished tasks appear here.' : 'Nothing is waiting here.'}
              </p>
            ) : (
              <ul className={`grid items-start gap-4 ${isFiltered ? 'lg:grid-cols-2' : ''}`}>
                {columnTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    isBusy={busyTaskIds.includes(task.id)}
                    onToggle={onToggle}
                    onEdit={onEdit}
                    onDelete={onDelete}
                  />
                ))}
              </ul>
            )}
          </section>
        )
      })}
    </div>
  )
}

export default TaskList
