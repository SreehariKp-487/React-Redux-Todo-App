function Welcomecard({name}) {
    const [isMorning, setIsMorning] = useState(true);

    return (
        <div  className="mb-6 p-4 rounded-md ">
            <h2>Welcome</h2>
            <p className="mb-2">{isMorning ? `Good Morning, ${name}` :` Good Evening, ${name}`}</p>
            <button className="bg-blue-900 hover:bg-blue-600 text-white rounded-xl"
            onClick={() => setIsMorning (isMorning)}>Time</button>
        </div>

    );
}

{/* <Static/>
      <Counter/>
      <Click/>
      <Welcomecard name="sreehari"/>
      <Bio/> */}