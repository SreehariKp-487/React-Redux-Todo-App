import React from 'react'
import {Link} from 'react-router-dom'
function navbar() {
    return (
        <div className="bg-gray-800 p-8 shadow-md flex justify-between items-center">
            <h1 className="text-purple-700 text-xl font-semibold">
                <img className='h-11 w-auto' alt='logo' src="https://i.pinimg.com/564x/8d/b2/4e/8db24e96dd8ddbe5791161c52cddfdc0.jpg"
                ></img>
            </h1>

            <div className="text-white text-lg space-x-6 flex">

                <Link to={'/'}>
                    <p className="hover:text-purple-500">Home</p>
                </Link>

                <Link to={'/about'}>
                    <p className="hover:text-purple-500">About</p>
                </Link>

                <Link to={'/support'}>
                    <p className="hover:text-purple-500">Support</p>
                </Link>

                <Link to={'/profile/Sreehari'}>
                    <p className="hover:text-purple-500">Profile</p>
                </Link>

                {/* <a className="hover:text-purple-500" href="#">Home</a>
                <a className="hover:text-purple-500" href="#">Products</a>
                <a className="hover:text-purple-500" href="#">Support</a>
                <a className="hover:text-purple-500" href="#">About</a> */}
            </div>

            <div className="text-white space-x-5 text-center">
                {/* <Link to="/profile/sreehari">
                    <button className="bg-blue-700 py-2 px-6 rounded-md hover:bg-blue-600">Login</button>
                </Link> */}
                
                <button className="bg-blue-700 py-2 px-6 rounded-md hover:bg-blue-600">SignUp</button>
            </div>
        </div>
    )
}

export default navbar