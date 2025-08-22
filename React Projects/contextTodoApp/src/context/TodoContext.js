import { createContext,useContext } from "react";


export const TodoContext = createContext({
    todos:[
        {
            id : 1,
            todo : "Task 1",
            completed : false
        },
    ],
    addTodo : (todo) => {},
    updateTodo : (id, tood) => {},
    deleteTodo : (id) => {},
    toggleComplete: (id) => {},
})

export const useTodo = () => {
    return useContext(TodoContext)
}

export const TodoContextProvider = TodoContext.Provider