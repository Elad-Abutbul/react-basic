import TodoCard from './TodoCard'

interface TodoListProps {
  tasks: string[]
}

function TodoList(props: TodoListProps) {
  return (
    <div className="space-y-2 mt-4">
      {props.tasks.map(task => (
        <TodoCard key={task} task={task} />
      ))}
    </div>
  )
}

export default TodoList
