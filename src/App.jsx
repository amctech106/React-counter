import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
  }

  function decrement() {
    count < 1 ? setCount(0) : setCount(count - 1);
  }

  function reset() {
    setCount(0);
  
  }

  return (
    <div className="main">
      <h1 className="heading">Tasbih Counter</h1>
      <div className="contant">
        <button onClick={increment}>+</button>
        <p>{count}</p>
        <button onClick={decrement}>-</button>
      </div>
      {count > 0 && <button onClick={reset} className="reset">
        🗘
      </button>}
    </div>
  );
}

export default App;
