import { createSlice,nanoid } from "@reduxjs/toolkit";

const loadFromLocalStorage = () => {
  try {
    const data = localStorage.getItem('todos');
    return data ? JSON.parse(data) : [{ id: '1', text: 'Hello World' }];
  } catch (error) {
    console.error('Failed to load from localStorage:', error);
    return [{ id: '1', text: 'Hello World' }];
  }
};

const initialState= {
    todos:loadFromLocalStorage()
}

export const todoSlice = createSlice({
    name : 'todo',
    initialState,
    reducers:{
        addTodo:(state,action) => {
            const todo = {
                id:nanoid(),
                text:action.payload
            }
            state.todos.push(todo)
        },
        removeTodo:(state,action) => {
            state.todos = state.todos.filter((todo) => todo.id !== action.payload)
        },
         updateTodo:(state,action) => {
            
            state.todos = state.todos.map((todo)=>todo.id === action.payload.id ? {...todo, text : action.payload.text} : todo)

        },
    }
})

export const {addTodo,updateTodo,removeTodo} = todoSlice.actions

export default todoSlice.reducer