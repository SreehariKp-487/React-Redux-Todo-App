import React from 'react'
import Navbar from './navbar'
import { decrement, increment,reset } from '../redux/Slice/counterSlice'
import {useDispatch,useSelector} from 'react-redux'
import { changeTheme } from '../redux/Slice/themeSlice'

// function Home() {

//   const count = useSelector((state) => state.counter.value)
//   const dispatch = useDispatch()

//   return (
//     <div className='min-h-screen bg-blue-300'>
//         <Navbar/>
//         <h1 className='text-4xl text-center'>This is Home page using "/" path</h1>
//         <br/>

      {/* <div className='bg-green-200 rounded py-4 space-x-1'>
      <h1 className='text-4xl'>Count:{count}</h1>
          <button onClick={()=>dispatch(increment())}
            className='bg-blue-700 py-2 px-4 rounded-md'>Increment
          </button>
          <button onClick={()=>dispatch(decrement())}
            className='bg-yellow-400 py-2 px-4 rounded-md'>Decrement
          </button>
          <button onClick={()=>dispatch(reset())}
            className='bg-red-700 py-2 px-4 rounded-md'>Reset
          </button>
        </div> */}

function Home() {

  const themechanger = useSelector((state) => state.theme.value)
  const dispatch = useDispatch()

  return (
    <div className= 'min-h-screen bg-blue-300' >
      
        <Navbar/>
        <h1 className='text-4xl text-center'>This is Home page using "/" path</h1>
        <br/>

        <div className={`min-h-screen p-10 ${
      themechanger === 'light' ? 'bg-white text-black' : 'bg-black text-white'
      }`}>

        <h1 className='text-4xl'>Theme:{themechanger}</h1>
          <button onClick={()=>dispatch(changeTheme())}
            className='bg-blue-700 py-2 px-4 rounded-md'>Change Theme
          </button>

      </div>
        

    </div>
  )
}

export default Home
