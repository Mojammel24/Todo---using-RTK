import {useState} from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {addTodo} from '../features/todoSlice'

const Todoform = () => {
    const todos = useSelector((state)=>state.todo)
    const [task, settask] = useState('')
    const dispatch = useDispatch()

    const addTask = (e)=>{
        e.preventDefault();
        
        if (task=='') return
        dispatch(addTodo({
            text: task,
            completed: false
        }))
        console.log(todos)
        settask('')
    }

  return (
    <>
   <div className="w-full max-w-md mx-auto mt-10">
  <form
    onSubmit={addTask}
    className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-md"
  >
    <input
      className="flex-1 border border-gray-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-800"
      type="text"
      value={task}
      onChange={(e) => settask(e.target.value)}
      placeholder="Enter a task..."
    />
    <button
      type="submit"
      className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition"
    >
      Add Task
    </button>
  </form>
</div>

    </>
  )
}

export default Todoform