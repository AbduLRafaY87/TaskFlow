import { CircleCheck, Clock, Layers } from 'lucide-react'

// Receives every task, not the filtered list, so the counts are always complete.
function StatsCards({ tasks, isReady }) {
  const pending = tasks.filter((task) => task.status === 'Pending').length

  const cards = [
    { label: 'Total Tasks', value: tasks.length, icon: Layers, color: 'bg-indigo-50 text-indigo-600' },
    { label: 'Pending Tasks', value: pending, icon: Clock, color: 'bg-amber-50 text-amber-700' },
    { label: 'Completed Tasks', value: tasks.length - pending, icon: CircleCheck, color: 'bg-emerald-50 text-emerald-700' },
  ]

  return (
    <dl className="grid grid-cols-3 gap-3 sm:gap-4">
      {cards.map(({ label, value, icon: Icon, color }) => (
        <div
          key={label}
          className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-3 sm:flex-row-reverse sm:items-center sm:justify-between sm:p-4"
        >
          <span className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${color}`}>
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col-reverse">
            <dd className="text-2xl font-semibold tabular-nums">{isReady ? value : '–'}</dd>
            <dt className="text-xs text-slate-600 sm:text-sm">{label}</dt>
          </div>
        </div>
      ))}
    </dl>
  )
}

export default StatsCards
