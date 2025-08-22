import React, { useState } from 'react'
import { useTodo } from '../context/todoContext'
import { Plus } from 'lucide-react'

function TodoForm() {
  const [todo, setTodo] = useState("")
  const { addTodo } = useTodo()

  const add = (e) => {
    e.preventDefault()
    if (!todo) return
    addTodo({ todo, completed: false })
    setTodo("")
  }

  return (
    <form onSubmit={add} className="flex">
      <input
        type="text"
        placeholder="Write a task"
        className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5 text-gray-200"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
      />
      <button 
        type="submit" 
        className="rounded-r-lg px-3 py-1 bg-indigo-500 hover:bg-indigo-400 text-white shrink-0 flex items-center justify-center"
      >
        <Plus size={20} />
      </button>
    </form>
  )
}

export default TodoForm


