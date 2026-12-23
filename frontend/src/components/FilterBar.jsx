import { Search } from 'lucide-react'
import { PRIORITIES, STATUSES } from '../utils/taskOptions.js'

const controlStyle =
  'h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-base sm:text-sm focus:border-indigo-600 focus:outline-2 focus:outline-indigo-200'

function FilterBar({ filters, onChange }) {
  function handleChange(event) {
    onChange({ ...filters, [event.target.name]: event.target.value })
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-[1fr_10rem_10rem]" role="search">
      <div className="relative col-span-2 sm:col-span-1">
        <Search
          className="pointer-events-none absolute top-3 left-3 size-4 text-slate-500"
          aria-hidden="true"
        />
        <input
          type="search"
          name="search"
          value={filters.search}
          onChange={handleChange}
          placeholder="Search by title"
          aria-label="Search tasks by title"
          className={`${controlStyle} pl-9 placeholder:text-slate-500`}
        />
      </div>

      <select
        name="status"
        value={filters.status}
        onChange={handleChange}
        aria-label="Filter by status"
        className={controlStyle}
      >
        <option value="All">All statuses</option>
        {STATUSES.map((status) => (
          <option key={status}>{status}</option>
        ))}
      </select>

      <select
        name="priority"
        value={filters.priority}
        onChange={handleChange}
        aria-label="Filter by priority"
        className={controlStyle}
      >
        <option value="All">All priorities</option>
        {PRIORITIES.map((priority) => (
          <option key={priority}>{priority}</option>
        ))}
      </select>
    </div>
  )
}

export default FilterBar
