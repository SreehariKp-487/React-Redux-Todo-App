import React from 'react'
import Navbar from './navbar'
import { useParams } from 'react-router-dom'

function login() {

     const {id } = useParams();
      let userName = `${id}`

  return (
    <div className='min-h-screen bg-yellow-300'>
        <Navbar/>
        <h1 className='text-4xl text-center'>This is Login page using "/" path</h1>
        <br/>
        <div className='bg-black py-10 px-5'>
            <input type="text"> Username :</input>
        <p className='text-2xl text-center'>Hello, Welcome {userName}</p>
        </div>
    </div>
  )
}

export default login
