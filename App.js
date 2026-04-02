import React, { useState, useEffect } from "react";
import "./App.css";

function CounterDisplay({ value }) {
  return <h2>Count: {value}</h2>;
}

function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log(count);
  }, [count]);

  return (
    <div className="container">
      <div className="box">
        <h1>Counter App</h1>

        <CounterDisplay value={count} />

        <button onClick={() => setCount(count + 1)}>Increase</button>
        <button onClick={() => setCount(count - 1)}>Decrease</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  );
}

export default App;