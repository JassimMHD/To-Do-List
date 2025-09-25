import { useState, useEffect } from "react";

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [edit, setEdit] = useState(false);
  const [inputValue, setInputValue] = useState("");

  return (
    <div>
      <h1>To-DO List</h1>
      <input
        type="text"
        placeholder="Enter new Todo"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button
        onClick={() => {
          setTodos([...todos, inputValue]);
          setInputValue("");
        }}
      >
        Add
      </button>
      <ul>
        {todos.map((list, index) => (
          <>
            <input type="text" value={list} key={index} disabled/>
            <button >Edit</button>
            <button>Delete</button>
          </>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
