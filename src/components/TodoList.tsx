import TodoCard from './TodoCard'

// TODO: Update the interface for task objects and the toggle function.
interface TodoListProps {
  tasks: string[]
  onDelete: (task: string) => void
}

function TodoList(props: TodoListProps) {
  return (
    <div className="space-y-2 mt-4">
      {/* TODO: Use each task title as the key and pass the toggle function. */}
      {props.tasks.map(task => (
        <TodoCard key={task} task={task} onDelete={props.onDelete} />
      ))}
    </div>
  )
}

export default TodoList
