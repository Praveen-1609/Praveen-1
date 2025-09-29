import { useState } from "react";

function UseCounter(initialValue = 0) {
    const [count, setCount] = useState(initialValue);

    const increment = () => setCount((c) => c + 1);
    const decrement = () => setCount((c) => c - 1);
    const reset = () => setCount(initialValue);
    const trim=(value)=>value.toString().trim();

    return { count, increment, decrement, reset ,trim };
}

export default UseCounter;