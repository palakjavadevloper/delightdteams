import { useState, useEffect } from "react";

function Counter() {

  const [count, setCount] = useState(0);

  useEffect(() => {
    alert("Button dabaya gaya");
  }, [count]);

  return (
    <button onClick={() => setCount(count + 1)}>
      Click: {count}
    </button>
  );
}

export default Counter;
