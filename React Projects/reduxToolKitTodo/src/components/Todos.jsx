import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { updateTodo,removeTodo } from '../features/todo/todoSlice'

function Todos() {
  const todos = useSelector(state => state.todo.todos);
  const dispatch = useDispatch();

  return (
    <>
      <div className="text-center text-gray-300 text-3xl font-semibold mt-8">My Todos</div>
      <ul className="list-none m-8 space-y-3">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex justify-between items-center bg-black border border-gray-700 px-4 py-2 rounded-lg"
          >
            <div onClick={() => dispatch(updateTodo(todo.id))} className="text-gray-300">{todo.text}</div>
            <div>
                {/* <button className="text-gray-300 bg-black border border-gray-600 p-2 hover:bg-gray-300/30 rounded-md transition">
                    <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    strokeWidth={1.5} 
                    stroke="currentColor" 
                    className="size-6">
                        <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                    </svg>
                </button> */}

                <button
                onClick={() => dispatch(removeTodo(todo.id))}
                className="text-gray-300 bg-black border border-gray-600 p-2 hover:bg-gray-300/30 rounded-md transition"
                >
                {/* delete icon (kept from Hitesh sir's UI but with your theme) */}
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="size-6"
                >
                    <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21
                    c.342.052.682.107 1.022.166m-1.022-.165L18.16 
                    19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 
                    2.25 0 01-2.244-2.077L4.772 5.79m14.456 
                    0a48.108 48.108 0 00-3.478-.397m-12 
                    .562c.34-.059.68-.114 1.022-.165m0 
                    0a48.11 48.11 0 013.478-.397m7.5 
                    0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 
                    51.964 0 00-3.32 0c-1.18.037-2.09 
                    1.022-2.09 2.201v.916m7.5 0a48.667 
                    48.667 0 00-7.5 0"
                    />
                </svg>
                </button>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}

export default Todos
