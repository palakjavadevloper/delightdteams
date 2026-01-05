import { useRef } from "react";

function ScrollExample() {
  const bottomRef = useRef(null);

  const scrollDown = () => {
    bottomRef.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      <button onClick={scrollDown}>Go to Bottom</button>

      <div style={{ height: "800px" }}></div>

      <h2 ref={bottomRef}>Bottom Section</h2>
    </div>
  );
}

export default ScrollExample;
