import { useRef, useState } from 'react'
import Button from './Button.jsx'
import Modal from './Modal.jsx'

function ConfirmDialog({ task, onConfirm, onClose }) {
  const [isDeleting, setIsDeleting] = useState(false)
  const [error, setError] = useState('')
  const isSubmitting = useRef(false) // Blocks a second click immediately

  async function handleDelete() {
    if (isSubmitting.current) return
    isSubmitting.current = true
    setError('')
    setIsDeleting(true)
    try {
      // App closes this dialog after the API confirms the deletion.
      await onConfirm(task)
    } catch (deleteError) {
      setError(deleteError.message)
      setIsDeleting(false)
      isSubmitting.current = false
    }
  }

  return (
    <Modal title="Delete Task" isBusy={isDeleting} onClose={onClose}>
      <p className="leading-relaxed wrap-anywhere text-muted">
        Delete <strong className="font-semibold text-ink">{task.title}</strong>? This cannot be
        undone.
      </p>
      {error && (
        <p role="alert" className="mt-4 rounded-xl bg-danger/10 px-4 py-3 text-sm text-danger">
          {error}
        </p>
      )}
      <div className="mt-6 flex justify-end gap-3">
        <Button variant="secondary" onClick={onClose} disabled={isDeleting} data-autofocus>
          Cancel
        </Button>
        <Button variant="danger" onClick={handleDelete} disabled={isDeleting}>
          {isDeleting ? 'Deleting…' : 'Delete'}
        </Button>
      </div>
    </Modal>
  )
}

export default ConfirmDialog
