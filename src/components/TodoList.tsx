import TodoCard from './TodoCard'

interface TodoListProps {
  tasks: string[]
  onDelete: (task: string) => void
}

function TodoList(props: TodoListProps) {
  return (
    <div className="space-y-2 mt-4">
      {props.tasks.map(task => (
        <TodoCard key={task} task={task} onDelete={props.onDelete} />
      ))}
    </div>
  )
}

export default TodoList
