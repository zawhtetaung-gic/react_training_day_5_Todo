import React, { useState } from 'react'

const Form = ({ todos, setTodos }) => {
    const [todo, setTodo] = useState("");
    // const [todos, setTodos] = useState([]);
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
        </div>
    )
}

export default Form