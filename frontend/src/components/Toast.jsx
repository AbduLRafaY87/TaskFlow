import { CircleAlert, CircleCheck, X } from 'lucide-react'
import { useEffect } from 'react'

// "toast" is null, or an object with a type ("success" or "error") and a message.
function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(onClose, toast.type === 'error' ? 8000 : 4000)
    return () => clearTimeout(timer)
  }, [toast, onClose])

  const isError = toast?.type === 'error'
  const Icon = isError ? CircleAlert : CircleCheck

  // The outer element always exists so that screen readers announce new messages.
  return (
    <div
      role="status"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-10 flex justify-center sm:justify-end"
    >
      {toast && (
        <div className="pointer-events-auto flex max-w-sm items-center gap-3 rounded-full bg-ink py-1.5 pr-1.5 pl-5 text-sm font-medium text-white shadow-lg shadow-ink/25">
          <Icon
            className={`size-5 shrink-0 ${isError ? 'text-[#ff8a94]' : 'text-[#5fe0b0]'}`}
            aria-hidden="true"
          />
          <span className="min-w-0 wrap-anywhere">{toast.message}</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Dismiss message"
            className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  )
}

export default Toast
