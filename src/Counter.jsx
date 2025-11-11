import { useState } from "react";
import Button from "./Button";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="bg-gray-800/80 p-5 rounded-lg text-center border border-cyan-700 shadow-[0_0_15px_#06b6d4] w-72 mx-auto">
      <p className="text-gray-200 font-barlow text-lg mb-4">
        Speed Level: <span className="text-cyan-400 font-bold">{count}</span>
      </p>
      <Button label="Rev Engine" color="red" onClick={() => setCount(count + 1)} />
    </div>
  );
}

export default Counter;
