import React from 'react';

export default function FilterBar({ setFilter, setSearch }) {
  return (
    <div className="filter-bar">
      <select onChange={e => setFilter(e.target.value)}>
        <option value="all">All</option>
        <option value="done">Completed</option>
        <option value="undone">Pending</option>
      </select>
      <input onChange={e => setSearch(e.target.value)} placeholder="Search task..." />
    </div>
  );
}
