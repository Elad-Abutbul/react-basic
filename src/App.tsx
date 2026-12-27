import { useState } from 'react'
import TodoList from './components/TodoList'

function App() {
  const [tasks, setTasks] = useState<string[]>([])
  const [input, setInput] = useState<string>('')

  // TODO: Allow adding a task to the start or end.
  function handleAddTask() {
    if (input === '' || tasks.includes(input)) return

    setTasks([...tasks, input])
    setInput('')
  }

  function handleDeleteTask(task: string) {
    setTasks(tasks.filter(t => t !== task))
  }

  // TODO: Create a function to clear all tasks.

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">My Tasks</h1>

      {/* TODO: Show the total number of tasks. */}

      <div className="flex gap-2">
        <input
          placeholder="Add a task"
          value={input}
          onChange={e => setInput(e.target.value)}
          className="border rounded p-2 flex-1 min-w-0"
        />

        <button
          onClick={handleAddTask}
          className="bg-blue-500 text-white rounded px-4"
        >
          Add
        </button>
      </div>

      <div className="flex gap-2 mt-2">
        {/* TODO: Connect the buttons to the correct functions. */}
        <button className="border rounded px-3 py-1">Add to start</button>
        <button className="text-red-500 px-3 py-1">Clear all</button>
      </div>

      <TodoList tasks={tasks} onDelete={handleDeleteTask} />
    </div>
  )
}

export default App
