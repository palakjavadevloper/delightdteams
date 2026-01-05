import { useEffect } from "react";

function Demo() {

  useEffect(() => {
    alert("Page open hua");
  }, []);

  return <h1>Hello</h1>;
}

export default Demo;
