import { LoaderCircle } from 'lucide-react'

function LoadingState() {
  return (
    <div
      role="status"
      className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-16 text-slate-600"
    >
      <LoaderCircle className="size-5 animate-spin text-indigo-600" aria-hidden="true" />
      Loading…
    </div>
  )
}

export default LoadingState
