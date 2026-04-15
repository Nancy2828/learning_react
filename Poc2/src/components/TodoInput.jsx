import { useState,useRef } from "react";
import "./TodoInput.css";
function TodoInput({ onAdd }) {
  const [input, setInput] = useState("");
  const inputRef = useRef(null);
  const handleAdd = () => {
    if (input.trim() === "")
         return;
    onAdd(input); //this will call addTodo in App.js
    setInput(""); //clear input after adding
    inputRef.current.focus();  //thus after adding task, cursor will be back to input field for next task entry
  };
  return (
    <>
      <div className="input-container">
  <input
    type="text"
    placeholder="Enter task..."
    value={input}
    onChange={(e) => setInput(e.target.value)}
    ref={inputRef}
  />
  <button onClick={handleAdd}>Add</button>
</div>
    </>
  );
}

export default TodoInput;