import React, { useState } from "react";
//using the hooks useState to create a counter with increment and decrement functionality, as well as a factor that can also be incremented and decremented.
//handling the multiple states using usestate hook in the same component.
export const Counter = () => {
  const [count, setCount] = useState(0);
  const [factor, setFactor] = useState(1);

  function increment() {
    setCount(count + factor);
  }
  function decrement() {
    setCount(count - factor);
  }
  function incrementfactor() {
    setFactor(factor + 1);
  }
  function decrementfactor() {
    setFactor(factor - 1);
  }
  return (
    <div>
      <h1>This is my counter : {count}</h1>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>

      <h1>This is my Factor :{factor}</h1>
      <button onClick={incrementfactor}>Increment</button>
      <button onClick={decrementfactor}>Decrement</button>
    </div>
  );
};
