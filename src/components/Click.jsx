function Click() {
  const [count, setCount] = useState(0);

  return (
    <div className="mb-6 p-4 border rounded-xl">
      <button 
        className="bg-green-500 text-white p-4 rounded hover:bg-green-600"
        onClick={() => setCount(count + 1)}
      >
        Click
      </button>
      <p>You clicked {count} times.</p>
    </div>
  );
}