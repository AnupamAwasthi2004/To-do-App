import React, { useEffect, useState } from "react";
import TodoList from "./components/TodoList";
import { getTodos, addTodo, toggleTodo, deleteTodo } from "./api";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");

  useEffect(() => {
    getTodos().then((res) => setTodos(res.data));
  }, []);

  const handleAdd = async () => {
    if (!task.trim()) return;
    const res = await addTodo(task);
    setTodos([...todos, res.data]);
    setTask("");
  };

  const handleToggle = async (id) => {
    const res = await toggleTodo(id);
    setTodos(todos.map((t) => (t.id === id ? res.data : t)));
  };

  const handleDelete = async (id) => {
    await deleteTodo(id);
    setTodos(todos.filter((t) => t.id !== id));
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold text-center mb-4">✅ To-Do List</h1>
      <div className="flex mb-4">
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="New task..."
          className="flex-grow border px-2 py-1 rounded"
        />
        <button
          onClick={handleAdd}
          className="ml-2 bg-blue-500 text-white px-4 py-1 rounded"
        >
          Add
        </button>
      </div>
      <TodoList todos={todos} onToggle={handleToggle} onDelete={handleDelete} />
    </div>
  );
}
