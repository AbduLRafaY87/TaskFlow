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
      <p className="text-sm wrap-anywhere text-slate-600">
        Delete <strong className="font-semibold text-slate-900">{task.title}</strong>? This cannot be
        undone.
      </p>
      {error && (
        <p role="alert" className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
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
