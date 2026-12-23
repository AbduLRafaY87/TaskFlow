import { Check, CircleCheck, Clock, LoaderCircle, Pencil, RotateCcw, Trash2 } from 'lucide-react'
import { daysUntil, describeDue, formatDate } from '../utils/dates.js'
import { PRIORITY_COLORS } from '../utils/taskOptions.js'

const focusStyle = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand'
const iconButtonStyle = `flex size-11 items-center justify-center rounded-full text-muted ${focusStyle}`

function TaskCard({ task, isBusy, onToggle, onEdit, onDelete }) {
  const isDone = task.status === 'Done'
  const isOverdue = !isDone && daysUntil(task.dueDate) < 0
  const StatusIcon = isDone ? CircleCheck : Clock
  const ToggleIcon = isBusy ? LoaderCircle : isDone ? RotateCcw : Check

  return (
    <li className="min-w-0 rounded-3xl bg-white p-5">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${PRIORITY_COLORS[task.priority]}`}>
          {task.priority}
          <span className="sr-only"> priority</span>
        </span>
        <span
          className={`inline-flex items-center gap-1.5 font-medium ${isDone ? 'text-done' : 'text-ink'}`}
        >
          <StatusIcon className="size-4" aria-hidden="true" />
          {task.status}
        </span>
      </div>

      <h4
        className={`mt-3 text-lg leading-snug font-semibold wrap-anywhere ${isDone ? 'text-muted line-through' : ''}`}
      >
        {task.title}
      </h4>
      <p className="mt-1 text-sm leading-relaxed wrap-anywhere whitespace-pre-line text-muted">
        {task.description}
      </p>
      <p className={`mt-3 text-sm ${isOverdue ? 'font-semibold text-danger' : ''}`}>
        {isOverdue && 'Overdue: '}
        Due <time dateTime={task.dueDate}>{formatDate(task.dueDate)}</time>
        {!isDone && ` (${describeDue(task.dueDate)})`}
      </p>

      <div className="mt-4 flex items-center gap-1">
        {/* aria-disabled keeps keyboard focus on the button. App ignores repeated clicks. */}
        <button
          type="button"
          id={`toggle-${task.id}`}
          onClick={() => onToggle(task)}
          aria-disabled={isBusy}
          aria-label={`Mark "${task.title}" as ${isDone ? 'pending' : 'done'}`}
          className={`mr-auto inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold aria-disabled:cursor-wait aria-disabled:opacity-60 ${focusStyle} ${
            isDone ? 'bg-page text-ink hover:bg-line' : 'bg-ink text-white hover:bg-brand'
          }`}
        >
          <ToggleIcon
            className={`size-4 ${isBusy ? 'animate-spin motion-reduce:animate-none' : ''}`}
            aria-hidden="true"
          />
          {isDone ? 'Mark pending' : 'Mark done'}
        </button>
        <button
          type="button"
          onClick={() => onEdit(task)}
          disabled={isBusy}
          aria-label={`Edit "${task.title}"`}
          title="Edit"
          className={`${iconButtonStyle} hover:bg-page hover:text-ink`}
        >
          <Pencil className="size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => onDelete(task)}
          disabled={isBusy}
          aria-label={`Delete "${task.title}"`}
          title="Delete"
          className={`${iconButtonStyle} hover:bg-danger hover:text-white`}
        >
          <Trash2 className="size-5" aria-hidden="true" />
        </button>
      </div>
    </li>
  )
}

export default TaskCard
