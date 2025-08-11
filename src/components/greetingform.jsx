import React, { useState } from 'react'

function greetingform() {

const [name, setName] = useState('');
const [isSubmitted, setIsSubmitted] = useState(false);

const handleInput= (runevent) => {
    setName(runevent.target.value);
    setIsSubmitted(false);
};
const handleSubmit = () => {
    if (name.trim()!== '') {
        setIsSubmitted(true)
    }
};


  return (
    <div className='bg-yellow-100 rounded-xl p-4'>
        <h1 className='text-lg font-bold font-serif'>Greeting Form</h1>
        <h1 className='text-md font-semibold'>Enter Your Name</h1>
        <input type="text" value={name} className='rounded-md border text-black'
        onChange={handleInput} />
        <br/>
        <button className='rounded-md bg-blue-800 hover:bg-blue-600 text-white py-2 px-4 gap-5' 
        onClick={handleSubmit}>
            Submit
        </button>
        {isSubmitted && (<p className='text-black font-bold font-serif' >Hello, {name}! </p>)}

    </div>
    
  )
}

export default greetingform

