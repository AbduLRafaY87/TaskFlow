import { X } from 'lucide-react'
import { useLayoutEffect, useRef } from 'react'

// The browser's <dialog> element keeps keyboard focus inside the modal and
// returns it to the previous button when the modal closes.
function Modal({ title, isBusy, onClose, children }) {
  const dialogRef = useRef(null)

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    dialog.showModal()
    dialog.querySelector('[data-autofocus]')?.focus()
    return () => dialog.close()
  }, [])

  // Escape closes the modal, except while a request is in progress.
  function handleEscape(event) {
    event.preventDefault()
    if (!isBusy) onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="modal-title"
      onCancel={handleEscape}
      onKeyDown={(event) => event.key === 'Escape' && handleEscape(event)}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-[1.75rem] bg-white p-6 text-ink backdrop:bg-ink/60 sm:p-8"
    >
      <div className="mb-5 flex items-center justify-between gap-4">
        <h2 id="modal-title" className="text-2xl font-bold tracking-tight">
          {title}
        </h2>
        <button
          type="button"
          onClick={onClose}
          disabled={isBusy}
          aria-label="Close"
          className="-mr-2 flex size-11 items-center justify-center rounded-full text-muted hover:bg-page hover:text-ink focus-visible:outline-2 focus-visible:outline-brand disabled:opacity-50"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>
      {children}
    </dialog>
  )
}

export default Modal
