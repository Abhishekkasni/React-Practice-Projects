import { useState } from 'react'
import './App.css'
import AddTodo from './components/AddTodo'
import Todos from './components/Todos'

function App() {

  return (
    <>
      <div className='text-gray-300 text-3xl text-center p-4 font-bold bg-black'>RTK Todo App</div>
      <div className="h-screen bg-zinc-900">
        <AddTodo />
        <Todos />
      </div>
    </>
  )
}

export default App
