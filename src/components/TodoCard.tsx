interface TodoCardProps {
  task: string
  // TODO: Add the delete function to the interface.
}

function TodoCard(props: TodoCardProps) {
  return (
    <div className="flex justify-between border rounded p-3">
      <span>{props.task}</span>

      {/* TODO: Call the delete function with this task on click. */}
      <button className="text-red-500">X</button>
    </div>
  )
}

export default TodoCard
