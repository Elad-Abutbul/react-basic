interface TodoCardProps {
  task: string
}

function TodoCard(props: TodoCardProps) {
  return (
    <div className="flex justify-between border rounded p-3">
      <span>{props.task}</span>
    </div>
  )
}

export default TodoCard
