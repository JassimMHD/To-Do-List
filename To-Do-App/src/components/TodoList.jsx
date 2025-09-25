import { useState, useEffect } from "react";

const TodoList = () => {
  const [todos, setTodos] = useState([]);

  return (
    <div>
      <h1>To-DO List</h1>
      <input type="text" />
      <button>Add</button>
    </div>
  );
};

export default TodoList;
