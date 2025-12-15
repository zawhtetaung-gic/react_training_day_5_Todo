import React, { useState } from "react";
import TodoItem from "./TodoItem";
import "../css/Style.css";

const Todo = () => {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTodos([...todos, todo]);
    setTodo("");
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          onChange={(e) => setTodo(e.target.value)}
          value={todo}
          type="text"
          placeholder="Enter todo"
        />
        <button type="submit">Add</button>
      </form>
      {/* {console.log(todos)} */}
      <ul>
        {todos.map((t, index) => (
          <TodoItem key={index} item={t} />
        ))}
      </ul>
      <h1 className="header">hello</h1>
      <h2 className="another">another hello</h2>
    </div>
  );
};

export default Todo;
