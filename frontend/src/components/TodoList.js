import React from "react";

export default function TodoList({ todos, onToggle, onDelete }) {
  return (
    <ul className="list">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className="flex justify-between items-center p-2 border-b"
        >
          <span
            onClick={() => onToggle(todo.id)}
            className={`cursor-pointer ${
              todo.done ? "line-through text-gray-500" : ""
            }`}
          >
            {todo.text}
          </span>
          <button
            onClick={() => onDelete(todo.id)}
            className="bg-red-500 text-white px-2 py-1 rounded"
          >
            ❌
          </button>
        </li>
      ))}
    </ul>
  );
}
