import React, { useState } from 'react';

export default function AddTodoForm({ onAdd }) {
  const [text, setText] = useState('');
  const [category, setCategory] = useState('General');
  const [due, setDue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd({ text, category, due });
    setText('');
    setCategory('General');
    setDue('');
  };

  return (
    <form onSubmit={handleSubmit} className="add-form">
      <input value={text} onChange={e => setText(e.target.value)} placeholder="New task" />
      <input type="date" value={due} onChange={e => setDue(e.target.value)} />
      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option>General</option>
        <option>Work</option>
        <option>Personal</option>
        <option>Shopping</option>
      </select>
      <button>Add</button>
    </form>
  );
}
