import TodoList from './components/TodoList'

function App() {
  // TODO: Replace this array with state. Start with an empty array.
  const tasks: string[] = ['Learn React', 'Practice props', 'Build a todo app']

  // TODO: Create state for the input.
  // TODO: Create a function to add a task and clear the input.

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">My Tasks</h1>

      <div className="flex gap-2">
        {/* TODO: Connect value and onChange to the input state. */}
        <input
          placeholder="Add a task"
          className="border rounded p-2 flex-1 min-w-0"
        />

        {/* TODO: Connect the add function to onClick. */}
        <button className="bg-blue-500 text-white rounded px-4">
          Add
        </button>
      </div>

      <TodoList tasks={tasks} />
    </div>
  )
}

export default App
