function tailwinddemo({message, setMessage, isLogged, setIsLogged}) {

    const handleClick = () => {
        setMessage('Hi, Sreehari')
        setIsLogged(true)
    }
    console.log(isLogged);
    

    return(
        <div className="bg-gray-800 p-8 shadow-md flex justify-between items-center">
               

            <h1 className="text-purple-700 text-xl font-semibold">LOGO</h1>


            <div className="text-white text-lg space-x-6">
            </div>
            <div className="text-white space-x-5 text-centre">

{isLogged ? <p>{message}</p> :<button onClick={handleClick} className="bg-blue-700 py-2 px-6 rounded-lg hover:bg-blue-500">Login</button>}
            </div>
        </div>
            
        )
    }

export default tailwinddemo
