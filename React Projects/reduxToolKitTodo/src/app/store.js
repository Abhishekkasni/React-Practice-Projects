import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../features/todo/todoSlice";

// Save to localStorage
const saveToLocalStorage = (state) => {
  try {
    const serializedState = JSON.stringify(state.todo.todos); // Only saving todos array
    localStorage.setItem("todos", serializedState);
  } catch (e) {
    console.warn("Failed to save state:", e);
  }
};

export const store = configureStore({
  reducer: {
    todo: todoReducer, // ✅ Proper key
  },
});

// Subscribe to store changes and save todos to localStorage
store.subscribe(() => {
  saveToLocalStorage(store.getState());
});
