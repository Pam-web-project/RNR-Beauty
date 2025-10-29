import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, reset } from "./counterSlice";

function Counter() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  return (
    <div>
      <h1>Count:{count}</h1>
      <button
        className="bg-blue-300 p-2 m-3"
        onClick={() => dispatch(increment())}
      >
        Increment
      </button>
      <button
        className="bg-blue-300 p-2  m-3"
        onClick={() => dispatch(decrement())}
      >
        Decrement
      </button>
      <button className="bg-blue-300 p-2 m-3" onClick={() => dispatch(reset())}>
        Reset
      </button>
    </div>
  );
}

export default Counter;
