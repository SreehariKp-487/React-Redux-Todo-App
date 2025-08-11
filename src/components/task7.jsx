import React, {useState} from 'react'

function task7() {
const [isBlue, setIsBlue] =  useState(true);

  return (
    <div className='text-center mt-8'>
      <div className={`w-40 h-40 mx-auto rounded-md ${isBlue ?"bg-blue-800" : "bg-green-800"}`}>
      </div>
      <button onClick={()=> setIsBlue(!isBlue)} className='bg-gray-500 rounded-md p-4 font-semibold'>Toggle color
      </button>
    </div>
  );
}


export default task7


