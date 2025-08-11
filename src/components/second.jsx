import React from 'react'
import Third from './third'

function second({name}) {
  return (
    <div className='bg-yellow-500 w-1/2 h-56'>
        <h1>Second</h1>
        <Third name={name}/>
    </div>
  )
}

export default second
