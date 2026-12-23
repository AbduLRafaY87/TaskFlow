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
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-xl border border-slate-200 bg-white p-5 text-slate-900 shadow-lg backdrop:bg-slate-900/40 sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 id="modal-title" className="text-lg font-semibold">
          {title}
        </h2>
        <button
          type="button"
          onClick={onClose}
          disabled={isBusy}
          aria-label="Close"
          className="-mr-2 flex size-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-indigo-600 disabled:opacity-50"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>
      {children}
    </dialog>
  )
}

export default Modal
