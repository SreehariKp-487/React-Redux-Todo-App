import React from 'react'
import { CounterContext } from '../contextAPI/counterContext'
import { useContext } from 'react'

function third({name}) {
    const {count,setCount} = useContext(CounterContext)
  return (
    <div className='bg-gray-500 w-1/2  h-48'>
        <h1>Third the name is: {name}</h1>
        <h1>Count:{count}</h1>
        <button onClick={()=> setCount(count+1)}
        className='bg-blue-700 py-2 px-6 rounded-md hover:bg-blue-600'>Incr</button>
        <button onClick={()=>setCount(count-1)}
        className='bg-blue-700 py-2 px-6 rounded-md hover:bg-blue-600'>Decr</button>
    </div>
  )
}

export default third
