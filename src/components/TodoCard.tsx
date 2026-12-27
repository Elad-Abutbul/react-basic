import type { Task } from '../interfaces/Task'

interface TodoCardProps {
  task: Task
  onDelete: (title: string) => void
  onToggle: (title: string) => void
}

function TodoCard(props: TodoCardProps) {
  return (
    <div className="flex justify-between border rounded p-3">
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={props.task.completed}
          onChange={() => props.onToggle(props.task.title)}
        />
        <span className={props.task.completed ? 'line-through' : ''}>{props.task.title}</span>
      </label>

      <button onClick={() => props.onDelete(props.task.title)} className="text-red-500">
        X
      </button>
    </div>
  )
}

export default TodoCard
