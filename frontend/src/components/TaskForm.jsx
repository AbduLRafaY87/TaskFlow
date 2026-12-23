import { useRef, useState } from 'react'
import { PRIORITIES, STATUSES } from '../utils/taskOptions.js'
import { validateTask } from '../utils/validateTask.js'
import Button from './Button.jsx'
import Modal from './Modal.jsx'

const FIELDS = ['title', 'description', 'priority', 'dueDate', 'status']

// Used for both creating and editing. "task" is null when creating.
function TaskForm({ task, onSave, onClose }) {
  const [values, setValues] = useState({
    title: task?.title ?? '',
    description: task?.description ?? '',
    priority: task?.priority ?? 'Medium',
    dueDate: task?.dueDate ?? '',
    status: task?.status ?? 'Pending',
  })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const formRef = useRef(null)
  // State changes appear after the next render, but a ref changes immediately.
  // This stops two very fast clicks from saving the task twice.
  const isSubmitting = useRef(false)

  function handleChange(event) {
    const { name, value } = event.target
    setValues({ ...values, [name]: value })
    setErrors({ ...errors, [name]: undefined })
  }

  function showErrors(newErrors) {
    setErrors(newErrors)
    const firstInvalid = FIELDS.find((field) => newErrors[field])
    if (firstInvalid) formRef.current.elements[firstInvalid].focus()
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (isSubmitting.current) return
    setFormError('')

    const newErrors = validateTask(values)
    if (Object.keys(newErrors).length > 0) {
      showErrors(newErrors)
      return
    }

    isSubmitting.current = true
    setIsSaving(true)
    try {
      // App closes this form after a successful save.
      await onSave({
        ...values,
        title: values.title.trim(),
        description: values.description.trim(),
      })
    } catch (error) {
      // The form stays open and keeps the entered values.
      setFormError(error.message)
      setIsSaving(false)
      isSubmitting.current = false
      if (error.fieldErrors) showErrors(error.fieldErrors)
    }
  }

  // Attributes shared by every input, including those that announce errors to screen readers.
  function fieldProps(name) {
    return {
      id: name,
      name,
      value: values[name],
      onChange: handleChange,
      'aria-required': true,
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? `${name}-error` : undefined,
      className: `mt-1 block w-full rounded-lg border bg-white px-3 py-2 text-base sm:text-sm focus:outline-2 ${
        errors[name]
          ? 'border-red-500 focus:outline-red-200'
          : 'border-slate-300 focus:border-indigo-600 focus:outline-indigo-200'
      }`,
    }
  }

  function renderField(name, label, input) {
    return (
      <div>
        <label htmlFor={name} className="text-sm font-medium text-slate-700">
          {label}
        </label>
        {input}
        {errors[name] && (
          <p id={`${name}-error`} className="mt-1 text-sm text-red-700">
            {errors[name]}
          </p>
        )}
      </div>
    )
  }

  return (
    <Modal title={task ? 'Edit Task' : 'Add Task'} isBusy={isSaving} onClose={onClose}>
      <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-4">
        {formError && (
          <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
            {formError}
          </p>
        )}

        {renderField('title', 'Title', <input type="text" data-autofocus {...fieldProps('title')} />)}
        {renderField(
          'description',
          'Description',
          <textarea rows={3} {...fieldProps('description')} />,
        )}

        <div className="grid gap-4 sm:grid-cols-3">
          {renderField(
            'priority',
            'Priority',
            <select {...fieldProps('priority')}>
              {PRIORITIES.map((priority) => (
                <option key={priority}>{priority}</option>
              ))}
            </select>,
          )}
          {renderField(
            'dueDate',
            'Due date',
            <input type="date" max="9999-12-31" {...fieldProps('dueDate')} />,
          )}
          {renderField(
            'status',
            'Status',
            <select {...fieldProps('status')}>
              {STATUSES.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>,
          )}
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Button variant="secondary" onClick={onClose} disabled={isSaving}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSaving}>
            {isSaving ? 'Saving…' : task ? 'Save Changes' : 'Add Task'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default TaskForm
