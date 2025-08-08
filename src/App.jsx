import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Header from './components/Header';
import AddTodoForm from './components/AddTodoForm';
import TodoList from './components/TodoList';
import FilterBar from './components/FilterBar';
import './index.css';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  // 📡 Fetch todos from API
  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/todos?_limit=5')
      .then(response => {
        const apiTodos = response.data.map((todo, index) => ({
  id: todo.id,
  text: `Task ${index + 1}`,
  done: todo.completed,
  category: 'General',
  due: ''
}));

        setTodos(apiTodos);
      });
  }, []);

  // ➕ Add new todo
  const addTodo = async (todo) => {
    const newTodo = {
      title: todo.text,
      completed: false,
    };
    const response = await axios.post('https://jsonplaceholder.typicode.com/todos', newTodo);
    setTodos([
      ...todos,
      {
        id: response.data.id || Date.now(), // JSONPlaceholder always returns 201
        text: todo.text,
        done: false,
        category: todo.category,
        due: todo.due
      }
    ]);
  };

  // ✔ Toggle done/undone (local only)
  const toggleTodo = (id) =>
    setTodos(todos.map(t =>
      t.id === id ? { ...t, done: !t.done } : t
    ));

  // ❌ Delete from API and local
  const deleteTodo = async (id) => {
    await axios.delete(`https://jsonplaceholder.typicode.com/todos/${id}`);
    setTodos(todos.filter(t => t.id !== id));
  };

  const filteredTodos = todos
    .filter(t => {
      if (filter === 'done') return t.done;
      if (filter === 'undone') return !t.done;
      return true;
    })
    .filter(t => t.text.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="app">
      <Header user="Akash" todos={todos} />
      <AddTodoForm onAdd={addTodo} />
      <FilterBar setFilter={setFilter} setSearch={setSearch} />
      <TodoList todos={filteredTodos} onToggle={toggleTodo} onDelete={deleteTodo} />
    </div>
  );
}
