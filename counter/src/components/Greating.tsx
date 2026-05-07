import { useState } from "react";
import React from "react";

type GreatingProps = {
  name: string;
};

const Greating = ({ name }: GreatingProps) => {
  const [count, setCount] = useState<number>(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Hello {name} 👋</h1>

      <h2>{count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment +
      </button>

      <button onClick={() => setCount(count - 1)} style={{ marginLeft: "10px" }}>
        Decrement -
      </button>
    </div>
  );
};

export default Greating;