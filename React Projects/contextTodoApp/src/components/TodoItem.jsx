import React, { useState } from 'react';
import { useTodo } from '../context';
import { Pencil, Save, Trash2 } from "lucide-react"; // icons

function TodoItem({ todo, index }) {
  const [isTodoEditable, setIsTodoEditable] = useState(false);
  const [todoMsg, setTodoMsg] = useState(todo.todo);

  const { updateTodo, deleteTodo, toggleComplete } = useTodo();

  const editTodo = () => {
    updateTodo(todo.id, { ...todo, todo: todoMsg });
    setIsTodoEditable(false);
  };

  const toggleCompleted = () => {
    toggleComplete(todo.id);
  };

  // Fixed palette of colors for active tasks
  const colorSchemes = [
    "bg-indigo-900 text-indigo-200",
    "bg-blue-900 text-blue-200",
    "bg-purple-900 text-purple-200",
    "bg-rose-900 text-rose-200",
    "bg-emerald-900 text-emerald-200",
    "bg-amber-900 text-amber-200",
    "bg-gray-800 text-gray-100",
  ];

  const activeColor = colorSchemes[index % colorSchemes.length];
  const completedColor = "bg-green-900/50 text-green-400";
  const taskColor = todo.completed ? completedColor : activeColor;

  return (
    <div
      className={`flex items-center border border-gray-700 rounded-lg px-3 py-2 gap-x-3 shadow-sm shadow-black/30 duration-300 ${taskColor}`}
    >
      {/* Checkbox */}
      <input
        type="checkbox"
        className="cursor-pointer accent-green-500"
        checked={todo.completed}
        onChange={toggleCompleted}
      />

      {/* Todo Text */}
      <input
        type="text"
        className={`border-none outline-none w-full bg-transparent rounded-lg 
          ${todo.completed ? "line-through opacity-70" : ""}
        `}
        value={todoMsg}
        onChange={(e) => setTodoMsg(e.target.value)}
        readOnly={!isTodoEditable}
      />

      {/* Action Buttons (Instagram-like icons) */}
      {!todo.completed && (
        <button
          onClick={() => {
            if (isTodoEditable) editTodo();
            else setIsTodoEditable((prev) => !prev);
          }}
          className="text-gray-300 hover:text-white transition-colors"
        >
          {isTodoEditable ? (
            <Save size={20} strokeWidth={1.5} />
          ) : (
            <Pencil size={20} strokeWidth={1.5} />
          )}
        </button>
      )}

      <button
        onClick={() => deleteTodo(todo.id)}
        className="text-gray-300 hover:text-rose-400 transition-colors"
      >
        <Trash2 size={20} strokeWidth={1.5} />
      </button>
    </div>
  );
}

export default TodoItem;





