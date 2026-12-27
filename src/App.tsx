import { useState } from 'react'
import TodoList from './components/TodoList'

function App() {
  // TODO: Create a Task interface with title and completed.
  // TODO: Change the tasks array to use the Task interface.
  const [tasks, setTasks] = useState<string[]>([])
  const [input, setInput] = useState<string>('')

  const [search, setSearch] = useState<string>('')

  function handleAddTask(where: 'start' | 'end') {
    // TODO: Check task titles and add a new task object.
    if (input === '' || tasks.includes(input)) return

    if (where === 'start') {
      setTasks([input, ...tasks])
    } else {
      setTasks([...tasks, input])
    }
    setInput('')
  }

  function handleDeleteTask(task: string) {
    // TODO: Delete using the task title.
    setTasks(tasks.filter(t => t !== task))
  }

  function handleClearTasks() {
    setTasks([])
  }

  // TODO: Create a function that toggles the completed value using map.
  // TODO: Search using the task title.
  const visibleTasks = tasks.filter(task => task.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">My Tasks</h1>

      <p className="mb-3">Total: {tasks.length}</p>
      {/* TODO: Show how many tasks are completed. */}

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

      <input placeholder="Search tasks" value={search} onChange={e => setSearch(e.target.value)} className="border rounded p-2 w-full mt-4" />

      {/* TODO: Pass the toggle function to TodoList. */}
      <TodoList tasks={visibleTasks} onDelete={handleDeleteTask} />
    </div>
  )
}

export default App
