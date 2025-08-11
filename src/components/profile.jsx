import React from 'react'
import Navbar from './navbar'
import { useParams } from 'react-router-dom'


function profile() {

  const {id } = useParams();
  let userName = `${id}`
  return (
    <div className='min-h-screen bg-red-400'>
        <Navbar/>
        <h1 className='text-4xl text-center'>This is profile page using "/" path</h1>
        <br/>
        <p className='text-2xl text-center'>Hello, Welcome {userName}!!</p>

    </div>
  )
}

export default profile