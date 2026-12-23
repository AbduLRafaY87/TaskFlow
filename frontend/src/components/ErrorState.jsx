import { CloudOff, RotateCcw } from 'lucide-react'
import Button from './Button.jsx'

function ErrorState({ message, onRetry }) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center rounded-[2rem] bg-white px-5 py-14 text-center"
    >
      <CloudOff className="size-10 text-danger" aria-hidden="true" />
      <h2 className="mt-4 text-xl font-bold">Your tasks could not be loaded</h2>
      <p className="mt-2 text-sm text-muted">{message}</p>
      <Button onClick={onRetry} className="mt-6">
        <RotateCcw className="size-4" aria-hidden="true" />
        Retry
      </Button>
    </div>
  )
}

export default ErrorState
