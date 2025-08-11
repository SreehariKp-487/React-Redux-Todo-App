import React, {useState} from 'react'
import { useDispatch } from 'react-redux'
import { addTask } from '../redux/Slice/TodoSlice'

function TodoInput() {

    const [task, setTask] = useState("");
    const dispatch = useDispatch();

    const handleAdd = () => {
        if (task.trim()!== "") {
            dispatch(addTask(task));
            setTask("");
        }
    }
  return (
    <div className="w-full max-w-2xl mx-auto">
    <h1 className="text-2xl font-bold font-serif mb-4">Todo App</h1>
    <div className='flex gap-2 mb-4'>
        <input type="text"
        className='flex-1 border p-2 rounded-md'
        placeholder='Enter a New task'
        value={task}
        onChange={(e) => setTask(e.target.value)}/>
        
        <button onClick={handleAdd}
        className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">
        ADD</button>
        
        </div>
    </div>
  )
}

export default TodoInput
