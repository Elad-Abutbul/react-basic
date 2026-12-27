import TodoList from './components/TodoList'

function App() {
  // TODO: Create an array of three tasks (strings).

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">My Tasks</h1>

      {/* TODO: Pass the tasks to TodoList using props. */}
      <TodoList />
    </div>
  )
}

export default App
