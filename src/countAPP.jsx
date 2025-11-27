import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  function increment() {
    if (count >= 100) {
      return;
    }
    setCount(count + 1);
  }

  function decrement() {
    if (count == 0) {
      return;
    }
    setCount(count - 1);
  }

  return (
    <div>
      <button onClick={increment}>+</button>
      <span>{count}</span>
      <button onClick={decrement}>-</button>
    <p>count is :{count % 2  == 0 ? "even":"odd"}</p>
    </div>
  );
}
