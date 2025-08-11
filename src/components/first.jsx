import React from 'react'
import Second from './second'

function first({name}) {
  return (
    <div className='bg-green-500 w-1/2 h-64'>
        <h1>First</h1>
    <Second name={name}/>
    </div>
  )
}

export default first
