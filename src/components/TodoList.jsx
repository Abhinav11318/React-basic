import React, { useState } from 'react'

const TodoList = () => {
    const [todos, setTodos] =  useState([]);
    const [inputValue, SetInputValue] = useState("");
    
    const handleSubmit = e =>{
        e.preventDefault()

        if(inputValue.trim()){
            setTodos([...todos, inputValue]);
            SetInputValue("");
        }
    }

    const handleChange = (e) => {
        SetInputValue(e.target.value);
    }
    return (
    <div>
        <h1>TodoList</h1>
        <form onSubmit={handleSubmit}>
            <input type="text" value={inputValue} onChange = {handleChange}placeholder="Add a new Todo"/>
            <button type="submit">Add Todo</button>
        </form>

        <ul>
            {todos.map((todo, index) =>(
                <li key={index}>{todo}</li>
            ))}
        </ul>
    </div>
    )

}

export default TodoList