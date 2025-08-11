function Static() {
  const [name] = useState("Guest");

  return (
    <div className="mb-6 p-4 border rounded-xl">
      <p>Hello, {name}</p>
    </div>
  );
}