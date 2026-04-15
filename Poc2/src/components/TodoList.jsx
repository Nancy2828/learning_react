import TodoItem from "./TodoItem";
import "./TodoList.css";
function TodoList({ todoss, onDelete , onToggle }) {
  return (
    <ul>
      {todoss.length === 0 && <p>No tasks yet</p>}
      {todoss.map((todo) => (
        <TodoItem key={todo.id}
         text={todo.text} 
         completed={todo.completed}
         onDelete={()=>onDelete(todo.id)}
         onToggle={()=>onToggle(todo.id)} />
      ))}
    </ul>
  );
}
export default TodoList;