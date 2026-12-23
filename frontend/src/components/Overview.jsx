import { Plus } from 'lucide-react'
import { daysUntil, describeDue } from '../utils/dates.js'
import Button from './Button.jsx'
import StatsCards from './StatsCards.jsx'

// Chooses the message that is most useful for the student right now.
function getMessage(tasks, loadState) {
  if (loadState === 'loading') return { headline: 'Getting your tasks.' }
  if (loadState === 'error') return { headline: 'Your tasks are out of reach right now.' }
  if (tasks.length === 0) {
    return { headline: 'Nothing planned yet.', detail: 'Add the first thing you need to finish.' }
  }

  const pending = tasks
    .filter((task) => task.status === 'Pending')
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))

  if (pending.length === 0) {
    return { headline: 'Everything is done.', detail: 'Enjoy the break, or plan what comes next.' }
  }

  const next = pending[0]
  const overdue = pending.filter((task) => daysUntil(task.dueDate) < 0).length

  if (overdue > 0) {
    return {
      headline: overdue === 1 ? '1 task is overdue.' : `${overdue} tasks are overdue.`,
      detail: `Start with: ${next.title}`,
    }
  }

  return {
    headline:
      pending.length === 1
        ? `1 task to go, due ${describeDue(next.dueDate)}.`
        : `${pending.length} tasks to go, and the next is due ${describeDue(next.dueDate)}.`,
    detail: `Up next: ${next.title}`,
  }
}

function Overview({ tasks, loadState, onAdd }) {
  const isReady = loadState === 'ready'
  const { headline, detail } = getMessage(tasks, loadState)

  return (
    <section className="grid gap-8 rounded-[2rem] bg-brand p-6 text-white sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16">
      <div className="min-w-0">
        <h1 className="max-w-[18ch] text-3xl leading-[1.15] font-bold tracking-tight text-balance sm:text-5xl">
          {headline}
        </h1>
        {detail && <p className="mt-4 line-clamp-2 max-w-prose wrap-anywhere text-white/90">{detail}</p>}
        <Button variant="accent" onClick={onAdd} disabled={!isReady} className="mt-7 w-full sm:w-auto">
          <Plus className="size-5" aria-hidden="true" />
          Add Task
        </Button>
      </div>

      <StatsCards tasks={tasks} isReady={isReady} />
    </section>
  )
}

export default Overview
