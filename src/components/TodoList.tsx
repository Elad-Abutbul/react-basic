import TodoCard from './TodoCard'
import type { Task } from '../interfaces/Task'

interface TodoListProps {
  tasks: Task[]
  onDelete: (title: string) => void
  onToggle: (title: string) => void
}

function TodoList(props: TodoListProps) {
  return (
    <div className="space-y-2 mt-4">
      {props.tasks.map(task => (
        <TodoCard key={task.title} task={task} onDelete={props.onDelete} onToggle={props.onToggle} />
      ))}
    </div>
  )
}

export default TodoList
