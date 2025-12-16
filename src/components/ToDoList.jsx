import React from 'react'
import TodoItem from "./TodoItem";

const ToDoList = ({ todos }) => {
    return (
        <div>
            {todos.map((t, index) => (
                <TodoItem key={index} item={t} />
            ))}
        </div>
    )
}

export default ToDoList