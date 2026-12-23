import TaskCard from './TaskCard.jsx'

function TaskList({ tasks, busyTaskIds, onToggle, onEdit, onDelete }) {
  return (
    <ul className="space-y-3">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          isBusy={busyTaskIds.includes(task.id)}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}

export default TaskList
