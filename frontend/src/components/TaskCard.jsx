import { CalendarDays, Check, CircleCheck, Clock, Flag, LoaderCircle, Pencil, RotateCcw, Trash2 } from 'lucide-react'
import { formatDate, isOverdue } from '../utils/dates.js'

const priorityStyles = {
  High: 'bg-red-50 text-red-700',
  Medium: 'bg-amber-50 text-amber-800',
  Low: 'bg-slate-100 text-slate-700',
}

const badgeStyle = 'inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium'
const focusStyle = 'focus-visible:outline-2 focus-visible:outline-indigo-600'
const iconButtonStyle = `flex size-10 items-center justify-center rounded-lg text-slate-600 ${focusStyle}`

function TaskCard({ task, isBusy, onToggle, onEdit, onDelete }) {
  const isDone = task.status === 'Done'
  const overdue = isOverdue(task)
  const StatusIcon = isDone ? CircleCheck : Clock
  const ToggleIcon = isBusy ? LoaderCircle : isDone ? RotateCcw : Check

  return (
    <li className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0 flex-1">
        <h2 className={`font-medium wrap-anywhere ${isDone ? 'text-slate-500 line-through' : ''}`}>
          {task.title}
        </h2>
        <p className="mt-1 text-sm wrap-anywhere whitespace-pre-line text-slate-600">
          {task.description}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span
            className={`${badgeStyle} ${isDone ? 'bg-emerald-50 text-emerald-700' : 'bg-indigo-50 text-indigo-700'}`}
          >
            <StatusIcon className="size-3.5" aria-hidden="true" />
            {task.status}
          </span>
          <span className={`${badgeStyle} ${priorityStyles[task.priority]}`}>
            <Flag className="size-3.5" aria-hidden="true" />
            {task.priority} priority
          </span>
          <span
            className={`inline-flex items-center gap-1 text-xs ${overdue ? 'font-medium text-red-700' : 'text-slate-600'}`}
          >
            <CalendarDays className="size-3.5" aria-hidden="true" />
            {overdue ? 'Overdue: ' : 'Due '}
            <time dateTime={task.dueDate}>{formatDate(task.dueDate)}</time>
          </span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1 border-t border-slate-100 pt-3 sm:border-0 sm:pt-0">
        {/* aria-disabled keeps keyboard focus on the button. App ignores repeated clicks. */}
        <button
          type="button"
          onClick={() => onToggle(task)}
          aria-disabled={isBusy}
          aria-label={`Mark "${task.title}" as ${isDone ? 'pending' : 'done'}`}
          className={`mr-auto inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 aria-disabled:cursor-wait aria-disabled:opacity-60 sm:mr-1 ${focusStyle}`}
        >
          <ToggleIcon className={`size-4 ${isBusy ? 'animate-spin' : ''}`} aria-hidden="true" />
          {isDone ? 'Mark pending' : 'Mark done'}
        </button>
        <button
          type="button"
          onClick={() => onEdit(task)}
          disabled={isBusy}
          aria-label={`Edit "${task.title}"`}
          title="Edit"
          className={`${iconButtonStyle} hover:bg-slate-100 hover:text-slate-900`}
        >
          <Pencil className="size-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => onDelete(task)}
          disabled={isBusy}
          aria-label={`Delete "${task.title}"`}
          title="Delete"
          className={`${iconButtonStyle} hover:bg-red-50 hover:text-red-700`}
        >
          <Trash2 className="size-4" aria-hidden="true" />
        </button>
      </div>
    </li>
  )
}

export default TaskCard
