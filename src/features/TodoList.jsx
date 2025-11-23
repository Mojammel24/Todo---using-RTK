import React, { useState } from 'react'
import {useSelector, useDispatch} from 'react-redux'
import { removeTodo, completed } from './todoSlice'

const TodoList = () => {
    const todos = useSelector((state)=>state.todo)
    const dispatch  = useDispatch();
    

    return (
        <>
        <div className="w-full max-w-md mx-auto mt-6">
          <ul className="flex flex-col gap-3">
            {todos.map((todo) => (
              <div
                key={todo.id}
                className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition"
              >
                <div className="flex items-center gap-3">
                  <input
                    onChange={()=>dispatch(completed(todo.id))
                    }
                    type="checkbox"
                    className="w-5 h-5 cursor-pointer accent-indigo-600"
                  />
      
                  <li className="text-lg font-medium text-gray-800">
                    {todo.text}
                  </li>
                </div>
      
                <button 
                onClick={()=>dispatch(removeTodo(todo.id))}
                className="text-red-500 cursor-pointer text-xl hover:text-red-700 transition">
                  ✖
                </button>
              </div>
            ))}
          </ul>
        </div>
      </>
      
      
  )
}

export default TodoList