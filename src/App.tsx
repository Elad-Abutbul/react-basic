import { useState } from 'react'
import TodoList from './components/TodoList'

function App() {
  const [tasks, setTasks] = useState<string[]>([])
  const [input, setInput] = useState<string>('')

  // TODO: Create state for the search input.

  function handleAddTask(where: 'start' | 'end') {
    if (input === '' || tasks.includes(input)) return

    if (where === 'start') {
      setTasks([input, ...tasks])
    } else {
      setTasks([...tasks, input])
    }
    setInput('')
  }

  function handleDeleteTask(task: string) {
    setTasks(tasks.filter(t => t !== task))
  }

  function handleClearTasks() {
    setTasks([])
  }

  // TODO: Find the tasks that match the search text.

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">My Tasks</h1>

      <p className="mb-3">Total: {tasks.length}</p>

      <div className="flex gap-2">
        <input
          placeholder="Add a task"
          value={input}
          onChange={e => setInput(e.target.value)}
          className="border rounded p-2 flex-1 min-w-0"
        />

        <button
          onClick={() => handleAddTask('end')}
          className="bg-blue-500 text-white rounded px-4"
        >
          Add
        </button>
      </div>

      <div className="flex gap-2 mt-2">
        <button onClick={() => handleAddTask('start')} className="border rounded px-3 py-1">Add to start</button>
        <button onClick={handleClearTasks} className="text-red-500 px-3 py-1">Clear all</button>
      </div>

      {/* TODO: Connect the search input to its state. */}
      <input placeholder="Search tasks" className="border rounded p-2 w-full mt-4" />

      {/* TODO: Pass the matching tasks to TodoList. */}
      <TodoList tasks={tasks} onDelete={handleDeleteTask} />
    </div>
  )
}

export default App
