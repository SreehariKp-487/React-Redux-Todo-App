import React, {useState} from 'react'
import { useDispatch } from 'react-redux'
import { removeTask,editTask,completeTask } from '../redux/Slice/TodoSlice'

function TodoItem({id,task,isCompleted}) {
    const dispatch = useDispatch();
    const [isEditing, setIsEditing] = useState(false);
    const [newTask, setNewTask] = useState(task);

    const handleSave = () => {
        if (newTask.trim()!== "") {
            dispatch(editTask({id,  newTask}));
            setIsEditing(false)
        }
    }
  return (
    <div className='flex items-center justify-between bg-gray-200 p-2 mb-2 rounded-md shadow-sm'>
        <div className='flex items-center gap-2'>
            <input
            type="checkbox"
            checked={isCompleted}
            className='bg-green-800 rounded-md'
            onChange={()=> dispatch(completeTask(id))}>
            </input>
            {isEditing ? (
          <input
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            className="border rounded p-1"
          />
        ) : (
          <span
            className={`${isCompleted ? "line-through text-gray-400" : ""}`}
          >
            {task}
          </span>
        )}
        </div>
        <div className="flex gap-2">
        {isEditing ? (
          <button
            onClick={handleSave}
            className="bg-green-500 text-white px-3 py-1 rounded-md hover:bg-green-600 transition"
          >
            SAVE
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="bg-yellow-500 text-white px-3 py-1 rounded-md hover:bg-yellow-600 transition"
          >
            EDIT
          </button>
        )}
        <button
          onClick={() => dispatch(removeTask(id))}
          className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition"
        >
          DELETE
        </button>
        </div>
    </div>
  )
}

export default TodoItem