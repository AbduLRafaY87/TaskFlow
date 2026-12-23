import { CircleAlert, RotateCcw } from 'lucide-react'
import Button from './Button.jsx'

function ErrorState({ message, onRetry }) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center rounded-lg border border-slate-200 bg-white px-4 py-12 text-center"
    >
      <CircleAlert className="size-8 text-red-600" aria-hidden="true" />
      <h2 className="mt-3 font-medium">Your tasks could not be loaded</h2>
      <p className="mt-1 text-sm text-slate-600">{message}</p>
      <Button onClick={onRetry} className="mt-5">
        <RotateCcw className="size-4" aria-hidden="true" />
        Retry
      </Button>
    </div>
  )
}

export default ErrorState
