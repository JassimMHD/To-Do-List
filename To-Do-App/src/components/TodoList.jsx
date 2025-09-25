import { useState, useEffect } from "react";

const TodoList = () => {
  

    
  const [todos, setTodos] = useState(() => {
    try {
      if (typeof window === "undefined") return [];
      const raw = localStorage.getItem("todos");
      return raw ? JSON.parse(raw) : [];
    } catch (err) {
      return [];
    }
  });

  const [inputValue, setInputValue] = useState("");
  const [editId, setEditId] = useState(null); // store id of editing todo
  const [editValue, setEditValue] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem("todos", JSON.stringify(todos));
    } catch (err) {}
  }, [todos]);

  const handleAddClick = () => {
    const text = inputValue.trim();
    if (text === "") return;
    const newTodo = { id: Date.now(), text };
    setTodos((prev) => [...prev, newTodo]);
    setInputValue("");
  };

  const handleDeleteClick = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
   


    if (editId === id) {
      setEditId(null);
      setEditValue("");
    }
  };

  const handleEditClick = (id) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;
    setEditId(id);
    setEditValue(todo.text);
  };

  const handleSaveClick = () => {
    setTodos((prev) =>
      prev.map((t) => (t.id === editId ? { ...t, text: editValue } : t))
    );
    setEditId(null);
    setEditValue("");
  };

  const handleCancelClick = () => {
    setEditId(null);
    setEditValue("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleAddClick();
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center py-10">
      <h1 className="text-3xl  mb-6">My To-Do List</h1>

      <div className="flex w-full max-w-md mb-4">
        <input
          type="text"
          placeholder="Enter new task..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 px-4 py-2 rounded-l-lg bg-gray-800 text-white border border-gray-700"
        />
        <button
          onClick={handleAddClick}
          className="px-4 py-2 rounded-r-lg bg-teal-600"
        >
          Add
        </button>
      </div>

      <ul className="w-full max-w-md space-y-3">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex items-center justify-between bg-gray-800 p-3 rounded-lg"
          >
            {editId === todo.id ? (
              <>
                <input
                  type="text"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  className="flex-1 px-2 py-1 bg-gray-700 rounded text-white"
                />
                <div className="space-x-2 ml-3 flex-shrink-0">
                  <button
                    onClick={handleSaveClick}
                    className="px-3 py-1 bg-yellow-800 rounded text-sm"
                  >
                    Save
                  </button>
                  <button
                    onClick={handleCancelClick}
                    className="px-3 py-1 bg-gray-600rounded text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <span className="flex-1 break-words">{todo.text}</span>
                <div className="space-x-2 ml-3 flex-shrink-0">
                  <button
                    onClick={() => handleEditClick(todo.id)}
                    className="px-3 py-1 bg-yellow-800 rounded text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteClick(todo.id)}
                    className="px-3 py-1 bg-yellow-800 rounded text-sm"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
