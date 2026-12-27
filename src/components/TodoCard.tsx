// TODO: Update the interface for a task object and the toggle function.
interface TodoCardProps {
  task: string
  onDelete: (task: string) => void
}

function TodoCard(props: TodoCardProps) {
  return (
    <div className="flex justify-between border rounded p-3">
      <div className="flex items-center gap-2">
        {/* TODO: Connect checked and onChange to the task. */}
        <input type="checkbox" />
        {/* TODO: Display the title and add line-through when completed. */}
        <span>{props.task}</span>
      </div>

      <button onClick={() => props.onDelete(props.task)} className="text-red-500">
        X
      </button>
    </div>
  )
}

export default TodoCard
