import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../features/todo/todoSlice'

function AddTodo() {

    const [input, setInput] = useState("");
    const dispatch = useDispatch();

    const addTodoHandler = (e) => {
        e.preventDefault();
        dispatch(addTodo(input));
        setInput("");
    }

  return (
     <form 
     onSubmit={addTodoHandler} 
     className="space-x-3 p-4 flex justify-center">
      <input
        type="text"
        className="bg-black rounded border border-gray-700 focus:border-gray-300 focus:ring-1 focus:ring-gray-300 text-base outline-none text-gray-300 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
        placeholder="Enter a Todo..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button
        type="submit"
        className="text-gray-300 bg-black border-1 border-gray-300 py-2 px-6 focus:outline-none hover:bg-gray-300/20 rounded text-lg"
      >
        Add Todo
      </button>
    </form>
  )
}

export default AddTodo