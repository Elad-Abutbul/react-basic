interface TodoCardProps {
  task: string
  onDelete: (task: string) => void
}

function TodoCard(props: TodoCardProps) {
  return (
    <div className="flex justify-between border rounded p-3">
      <span>{props.task}</span>

      <button onClick={() => props.onDelete(props.task)} className="text-red-500">
        X
      </button>
    </div>
  )
}

export default TodoCard
