import { Inbox } from 'lucide-react'

// "children" is the button that helps the user continue.
function EmptyState({ title, message, children }) {
  return (
    <div className="flex flex-col items-center rounded-lg border border-dashed border-slate-300 bg-white px-4 py-12 text-center">
      <Inbox className="size-8 text-slate-400" aria-hidden="true" />
      <h2 className="mt-3 font-medium">{title}</h2>
      <p className="mt-1 mb-5 text-sm text-slate-600">{message}</p>
      {children}
    </div>
  )
}

export default EmptyState
