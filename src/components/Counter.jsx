function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="mb-6 p-4 border rounded-xl">
      <p className="mb-2">Count: {count}</p>
        <button 
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600" 
          onClick={() => setCount(count + 1)}
        >
          +
        </button>
        <button 
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600" 
          onClick={() => setCount(count - 1)}
        >
          -
        </button>
      </div>
  );
}