import React from 'react'
import { useSelector } from 'react-redux'
import TodoItem from "./TodoItem";

function TodoList() {
    const todos = useSelector((state) => state.todos.todos)

    return(
        <div>
            {todos.length === 0?(
                <p className='text-gray-500 text-center'>No Task currently</p>) :(
                 todos.map((todo)=> <TodoItem key={todo.id} {...todo}/>)
            )}
        </div>
    )
}

export default TodoList
