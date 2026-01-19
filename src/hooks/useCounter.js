import { useState } from 'react';

export const useCounter = () => {
  const [count, setCount] = useState(0);
  const [isAddition, setIsAddition] = useState(true);
  const reset = () => setCount(0);
  const toggleAddition = () => setIsAddition(!isAddition);
  const operation = isAddition ? "Add" : "Subtract";
  const calculate = isAddition
    ? () => setCount((currentCount) => currentCount + 1)
    : () => setCount((currentCount) => currentCount - 1);

  return { count, calculate, operation, toggleAddition, reset };
}
