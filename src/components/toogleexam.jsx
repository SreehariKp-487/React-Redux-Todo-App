import React, { useState } from 'react'

function toogleexam() {
    const [isShow, setIsShow]=useState(false)

    const toggleText =()=>{
        setIsShow(!isShow)
    }
  return (
    <div className='p-4 items-center'>
    <button onClick={toggleText} className='bg-slate-500 rounded-md'>
        {isShow?"Hide Text":"ShowText"}
    </button>
    {isShow&&<p>Hey Its me Sreehari</p>}
    </div>
  )
}

export default toogleexam