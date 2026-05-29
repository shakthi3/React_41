import React, { useState, useMemo } from "react";

function UseMemo() {
  const [numbers] = useState([10, 20, 30, 40, 50]);
  const [count, setCount] = useState(0);

  // Expensive Derived Value using useMemo
  const average = useMemo(() => {
    console.log("Calculating Average...");

    let total = 0;

    for (let i = 0; i < numbers.length; i++) {
      total += numbers[i];
    }

    return total / numbers.length;
  }, [numbers]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>useMemo</h1>

      <h3>Numbers: {numbers.join(", ")}</h3>

      <h2>Average: {average}</h2>

      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>Increase Count</button>
    </div>
  );
}

export default UseMemo;
