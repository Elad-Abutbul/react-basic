import { useState } from 'react'
import TodoList from './components/TodoList'
import type { Task } from './interfaces/Task'

function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [input, setInput] = useState<string>('')
  const [search, setSearch] = useState<string>('')

  function handleAddTask(where: 'start' | 'end') {
    if (input === '' || tasks.filter(task => task.title === input).length > 0) return

    const newTask: Task = { title: input, completed: false }

    if (where === 'start') {
      setTasks([newTask, ...tasks])
    } else {
      setTasks([...tasks, newTask])
    }
    setInput('')
  }

  function handleDeleteTask(title: string) {
    setTasks(tasks.filter(task => task.title !== title))
  }

  function handleClearTasks() {
    setTasks([])
  }

  function handleToggleTask(title: string) {
    setTasks(tasks.map(task =>
      task.title === title ? { ...task, completed: !task.completed } : task
    ))
  }

  const visibleTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(search.toLowerCase())
  )
  const completedCount = tasks.filter(task => task.completed).length

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">My Tasks</h1>
      <p className="mb-3">Total: {tasks.length} | Completed: {completedCount}</p>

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
        <button onClick={() => handleAddTask('start')} className="border rounded px-3 py-1">
          Add to start
        </button>
        <button onClick={handleClearTasks} className="text-red-500 px-3 py-1">
          Clear all
        </button>
      </div>

      <input
        placeholder="Search tasks"
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="border rounded p-2 w-full mt-4"
      />

      <TodoList tasks={visibleTasks} onDelete={handleDeleteTask} onToggle={handleToggleTask} />
    </div>
  )
}

export default App
