import React from "react";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTodo, deleteTodo } from "./todoSlice";

function TodoInput() {
  const [input, setInput] = useState("");
  const todos = useSelector((state) => state.todo);
  const dispatch = useDispatch();

  const handleInput = () => {
    if (input.trim() != "") {
      dispatch(addTodo(input));
      setInput("");
    }
  };
  return (
    <div>
      <input
        className="border-2 bg-blue-200 p-2"
        type="text"
        placeholder="Enter a todo"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button
        className="border-1 bg-blue-500"
        onClick={() => dispatch(handleInput())}
      >
        add
      </button>

      <ul>
        {todos.map((todo, index) => {
          return (
            <li className="border-2 p-2" key={index}>
              {todo.text}
              <button
                className="ms-2 border-2 bg-amber-300"
                onClick={() => dispatch(deleteTodo(todo.id))}
              >
                remove
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default TodoInput;
