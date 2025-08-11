import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'


function App() {
  return(
    <div className="bg-gray-100 min-h-screen rounded-md items-center">
      <h1>
        <div>
          <TodoInput/>
          <TodoList/>
        </div>
      </h1>
    </div>
  )
}









export default App