import { useState } from 'react';

export const useCounter = () => {
  const [count, setCount] = useState(0);
  const [isPositive, setIsPositive] = useState(true);
  const reset = () => setCount(0);
  const reverse = () => setIsPositive(!isPositive);
  const mode = isPositive ? "increment" : "decrement";
  const calculate = isPositive
    ? () => setCount((currentCount) => currentCount + 1)
    : () => setCount((currentCount) => currentCount - 1);

  return { count, calculate, mode, reverse, reset };
}
