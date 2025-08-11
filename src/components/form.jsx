import React, { useState } from 'react'

function form() {

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [error, setError] = useState('')

    const handleFormData = (runevent)=> {
        setError('')
        runevent.preventDefault()
        
        console.log('form Submision working...');

        // trim- remove white spaces eg: name="            sreehari"
        
        if (name.trim()=== '' || email.trim()=== '') {
            setError('All fields must be required')
            return
        }
        console.log('Form Submission Successfully completed');
        
    }


  return (
    <div>
        <h1 className='text-xl font-semibold'>Form</h1>

        <form onSubmit={handleFormData}>

            <div className='mt-4'>
                <label htmlFor=''>Name :</label>
                <input type="text" value={name} 
                onChange={(runevent) => setName(runevent.target.value)}
                />
                <br/>

            </div>

            <div className='mt-4'>
                <label htmlFor=''>Email :</label>
                <input type="email" value={email} 
                onChange={(runevent) => setEmail(runevent.target.value)}
                />
                <br/>
                {error && <p className='text-red-600'>{error}</p>}

            </div>
            <button className='bg-blue-800 text-white 
            rounded-sm p-5' type="submit">Submit</button>
        </form>
    </div>
  )
}

export default form
