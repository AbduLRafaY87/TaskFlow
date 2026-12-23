import { Search } from 'lucide-react'
import { PRIORITIES, STATUSES } from '../utils/taskOptions.js'

const controlStyle =
  'h-11 w-full rounded-full border border-line bg-white px-4 text-base sm:text-sm focus:border-brand focus:outline-2 focus:outline-brand/30'

function FilterBar({ filters, onChange }) {
  function handleChange(event) {
    onChange({ ...filters, [event.target.name]: event.target.value })
  }

  return (
    <div
      className="grid w-full grid-cols-2 gap-3 sm:grid-cols-[1fr_10rem_10rem] lg:w-[38rem]"
      role="search"
    >
      <div className="relative col-span-2 sm:col-span-1">
        <Search
          className="pointer-events-none absolute top-3.5 left-4 size-4 text-muted"
          aria-hidden="true"
        />
        <input
          type="search"
          name="search"
          value={filters.search}
          onChange={handleChange}
          placeholder="Search by title"
          aria-label="Search tasks by title"
          className={`${controlStyle} pl-10 placeholder:text-muted`}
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
