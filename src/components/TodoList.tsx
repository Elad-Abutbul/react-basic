import TodoCard from './TodoCard'

interface TodoListProps {
  tasks: string[]
  // TODO: Add the delete function to the interface.
}

function TodoList(props: TodoListProps) {
  return (
    <div className="space-y-2 mt-4">
      {props.tasks.map(task => (
        // TODO: Pass the delete function to TodoCard.
        <TodoCard key={task} task={task} />
      ))}
    </div>
  )
}

export default TodoList
