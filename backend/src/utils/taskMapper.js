// The database column is due_date, but the API always uses dueDate.

export function toApiTask(row) {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    priority: row.priority,
    dueDate: row.due_date,
    status: row.status,
    created_at: row.created_at,
    updated_at: row.updated_at,
  }
}

export function toDatabaseTask({ dueDate, ...fields }) {
  return dueDate === undefined ? fields : { ...fields, due_date: dueDate }
}
