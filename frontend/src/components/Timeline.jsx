import { TriangleAlert } from 'lucide-react'
import { daysUntil, formatDate, getToday } from '../utils/dates.js'
import { PRIORITIES, PRIORITY_COLORS } from '../utils/taskOptions.js'

const DAYS_SHOWN = 14
const MAX_ROWS = 6

function getDays() {
  return Array.from({ length: DAYS_SHOWN }, (_, index) => {
    const day = getToday()
    day.setDate(day.getDate() + index)
    return day
  })
}

function describeTimeLeft(days) {
  if (days < 0) return days === -1 ? '1 day overdue' : `${-days} days overdue`
  if (days === 0) return 'Due today'
  return days === 1 ? '1 day left' : `${days} days left`
}

// Each bar starts today and ends on the due date, so a short bar means little time.
function TimelineBar({ task, index }) {
  const days = daysUntil(task.dueDate)
  const label = describeTimeLeft(days)

  if (days < 0) {
    return (
      <span className="flex h-10 items-center gap-1.5 text-sm font-semibold text-danger">
        <TriangleAlert className="size-4" aria-hidden="true" />
        {label}
      </span>
    )
  }

  const isBeyondView = days >= DAYS_SHOWN
  const width = isBeyondView ? 100 : ((days + 1) / DAYS_SHOWN) * 100
  const labelFits = days >= 5

  return (
    <span className="flex h-10 items-center gap-2 text-sm font-semibold">
      <span
        className={`flex h-full shrink-0 animate-grow items-center justify-end px-4 whitespace-nowrap ${
          isBeyondView ? 'rounded-l-full' : 'rounded-full'
        } ${PRIORITY_COLORS[task.priority]}`}
        style={{ width: `${width}%`, animationDelay: `${index * 80}ms` }}
      >
        {labelFits && label}
      </span>
      {!labelFits && <span className="whitespace-nowrap">{label}</span>}
    </span>
  )
}

function Timeline({ tasks, onEdit }) {
  const pending = tasks
    .filter((task) => task.status === 'Pending')
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))

  if (pending.length === 0) return null

  const hiddenCount = pending.length - MAX_ROWS

  return (
    <section className="rounded-[2rem] bg-white p-5 sm:p-8" aria-labelledby="timeline-title">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <div>
          <h2 id="timeline-title" className="text-2xl font-bold tracking-tight">
            Next two weeks
          </h2>
          <p className="mt-1 text-sm text-muted">
            Each bar ends on the due date. Select a task to edit it.
          </p>
        </div>
        <ul className="flex gap-4 text-sm" aria-label="Priority colours">
          {PRIORITIES.toReversed().map((priority) => (
            <li key={priority} className="flex items-center gap-2">
              <span className={`size-3 rounded-full ${PRIORITY_COLORS[priority]}`} />
              {priority}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mt-6">
        {/* Dates and vertical lines. The task rows are placed on top. */}
        <div className="absolute inset-y-0 right-0 left-0 grid grid-cols-14 md:left-60" aria-hidden="true">
          {getDays().map((day, index) => (
            <div key={index} className="border-l border-line text-xs">
              <span
                className={`-ml-px flex h-7 items-center justify-center tabular-nums ${
                  index === 0 ? 'rounded-r-full bg-ink font-semibold text-white' : 'text-muted'
                } ${index % 2 === 1 ? 'max-sm:hidden' : ''}`}
              >
                {day.getDate()}
                {/* Names the month where it changes, for example "1 Jan". */}
                {day.getDate() === 1 && (
                  <span className="max-md:hidden">
                    &nbsp;{day.toLocaleDateString('en-GB', { month: 'short' })}
                  </span>
                )}
              </span>
            </div>
          ))}
        </div>

        <ul className="relative space-y-3 pt-10">
          {pending.slice(0, MAX_ROWS).map((task, index) => (
            <li key={task.id}>
              <button
                type="button"
                onClick={() => onEdit(task)}
                title={`Due ${formatDate(task.dueDate)}`}
                className="grid w-full gap-1 rounded-2xl text-left hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand md:grid-cols-[14rem_1fr] md:items-center md:gap-4"
              >
                <span className="w-fit max-w-full truncate bg-white pr-2 text-sm font-medium">
                  {task.title}
                </span>
                <TimelineBar task={task} index={index} />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {hiddenCount > 0 && (
        <p className="mt-5 text-sm text-muted">
          {hiddenCount} more pending {hiddenCount === 1 ? 'task is' : 'tasks are'} listed below.
        </p>
      )}
    </section>
  )
}

export default Timeline
