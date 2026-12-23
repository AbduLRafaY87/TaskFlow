const RADIUS = 52
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

// Receives every task, not the filtered list, so the counts are always complete.
function StatsCards({ tasks, isReady }) {
  const total = tasks.length
  const completed = tasks.filter((task) => task.status === 'Done').length
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100)

  const counts = [
    { label: 'Total tasks', value: total },
    { label: 'Pending tasks', value: total - completed },
    { label: 'Completed tasks', value: completed },
  ]

  return (
    <div className="flex items-center gap-5 sm:gap-10">
      <div className="relative size-28 shrink-0 sm:size-44">
        <svg viewBox="0 0 120 120" className="size-full -rotate-90" aria-hidden="true">
          <circle cx="60" cy="60" r={RADIUS} fill="none" strokeWidth="14" className="stroke-white/20" />
          {percent > 0 && (
            <circle
              cx="60"
              cy="60"
              r={RADIUS}
              fill="none"
              strokeWidth="14"
              strokeLinecap="round"
              strokeDasharray={`${(percent / 100) * CIRCUMFERENCE} ${CIRCUMFERENCE}`}
              className="stroke-medium transition-[stroke-dasharray] duration-500 motion-reduce:transition-none"
            />
          )}
        </svg>
        <p className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold sm:text-4xl">{isReady ? `${percent}%` : '–'}</span>
          <span className="text-xs text-white/90 sm:text-sm">finished</span>
        </p>
      </div>

      <dl className="space-y-3">
        {counts.map(({ label, value }) => (
          <div key={label} className="flex items-baseline gap-2 sm:gap-3">
            <dd className="order-first min-w-6 sm:min-w-8 text-2xl font-bold tabular-nums sm:text-3xl">
              {isReady ? value : '–'}
            </dd>
            <dt className="text-sm text-white/90">{label}</dt>
          </div>
        ))}
      </dl>
    </div>
  )
}

export default StatsCards
