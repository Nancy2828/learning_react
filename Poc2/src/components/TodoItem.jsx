import { useState,useRef } from "react";
function TodoItem({ text, completed, onDelete, onToggle }) {
  //const[input, setInput] = useState("");
  //const inputRef = useRef(null);
  return (
    <li>
      <span
        onClick={onToggle}
        style={{
          textDecoration: completed ? "line-through" : "none",
          cursor: "pointer"
        }}
      >
        {text}
      </span>
      <button onClick={onDelete}>Delete</button>
    </li>
  );
}

export default TodoItem;