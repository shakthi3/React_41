import { useEffect, useState } from "react";

function CleanupEffect() {
  const [count, setCount] = useState(0);
  const [show, setShow] = useState(true);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Cleanup Effect</h1>

      <button onClick={() => setShow(!show)}>
        {show ? "Hide Timer" : "Show Timer"}
      </button>

      {show && <Timer count={count} setCount={setCount} />}
    </div>
  );
}

function Timer({ count, setCount }) {
  useEffect(() => {
    console.log("Timer Started");

    const timer = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);

    // Cleanup Function
    return () => {
      clearInterval(timer);
      console.log("Timer Cleared");
    };
  }, [setCount]);

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Count: {count}</h2>
    </div>
  );
}

export default CleanupEffect;
