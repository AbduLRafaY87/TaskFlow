import { LoaderCircle } from 'lucide-react'

function LoadingState() {
  return (
    <div
      role="status"
      className="flex items-center justify-center gap-3 rounded-[2rem] bg-white px-4 py-20 text-lg font-medium"
    >
      <LoaderCircle
        className="size-6 animate-spin text-brand motion-reduce:animate-none"
        aria-hidden="true"
      />
      Loading…
    </div>
  )
}

export default LoadingState
