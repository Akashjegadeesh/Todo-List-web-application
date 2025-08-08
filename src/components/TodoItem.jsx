import React from 'react';

export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={`todo-item ${todo.done ? 'done' : ''}`}>
      <div>
        <input type="checkbox" checked={todo.done} onChange={() => onToggle(todo.id)} />
        <span>{todo.text}</span>
        <small>{todo.category} | Due: {todo.due || 'N/A'}</small>
      </div>
      <button onClick={() => onDelete(todo.id)}>🗑</button>
    </li>
  );
}
