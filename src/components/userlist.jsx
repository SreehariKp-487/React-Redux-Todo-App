import React, { useState } from 'react'

function userlist() {

const [users, setUsers] = useState([
    { name: "Asha", age: 24 },
  	{ name: "Rahul", age: 28 },
  	{ name: "Meena", age: 22 }
]);

  return (
    <div className='bg-gray-300 rounded-xl p-4'>
        <h1 className='font-semibold text-black mb-4'></h1>
        <ul>
        {users.map((user)=> (
            <li>Name : {user.name}, age: {user.age}</li>
        )
            ) }
            

        </ul>
    </div>
  )
}

export default userlist