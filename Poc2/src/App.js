import Header from "./components/Header";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import { useState, useEffect, useMemo } from "react";
import { ThemeContext } from "./context/ThemeContext";
import "./App.css";
function App() {
  const [todos, setTodos] = useState([]);
  const [theme, setTheme] = useState("light");
  useEffect(() => {
  const storedTodos = JSON.parse(localStorage.getItem("todos")) || [];
  if (storedTodos) {
    setTodos(storedTodos);
  }
}, []);
  useEffect(() => {
  localStorage.setItem("todos", JSON.stringify(todos));
}, [todos]);
  const addTodo = (task) => {
  const newTodo = {
    id: Date.now(),
    text: task,
    completed: false
  };
  setTodos([...todos, newTodo]);
  };
  const deleteTodo = (id) => {
  const updatedTodos = todos.filter((todo) => todo.id !== id);
  setTodos(updatedTodos);
  };
  const toggleTodo = (id) => {
  const updatedTodos = todos.map((todo) =>
    todo.id === id
      ? { ...todo, completed: !todo.completed }
      : todo
  );
  setTodos(updatedTodos);
  };
  const completedCount = useMemo(() => {
  console.log("Calculating completed...");
  return todos.filter((todo) => todo.completed).length;
}, [todos]);
const pendingCount = useMemo(() => {
  return todos.filter((todo) => !todo.completed).length;
}, [todos]);
  return (
    <>
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div className={theme === "light" ? "light" : "dark"}>
        <div className="app-container">
  <Header />
  <h3>Completed: {completedCount}</h3>
  <h3>Pending: {pendingCount}</h3>
  <TodoInput onAdd={addTodo} />
  <TodoList todoss={todos} onDelete={deleteTodo} onToggle={toggleTodo} />
</div>
    </div>
    </ThemeContext.Provider>
      </>
  );
}
export default App;
//todos = []          (current value)
//setTodos = function (to update value)
//addTodo → actual function (in App)
//onAdd   → name used in child