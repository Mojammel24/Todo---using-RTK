import { createSlice } from "@reduxjs/toolkit";

const initialState = [
    {id:1, text:'Hello world', completed:false}
]

export const todoSlice = createSlice({
    name:'todo',
    initialState,
    reducers:{
        addTodo: (state, action)=>{
            const todo = {
                id:Date.now(),
                text: action.payload.text,
                completed: action.payload.completed
            }
            state.unshift(todo)
        },
        removeTodo: (state, action)=>{
           return state.filter((todo)=>todo.id!=action.payload)
        },
        completed: (state, action)=>{
            const clickedtodo = state.find(todo=> todo.id==action.payload);
            if (clickedtodo)clickedtodo.completed = !clickedtodo.completed
        }
    }
})

export const {addTodo, removeTodo, completed} = todoSlice.actions

export default todoSlice.reducer