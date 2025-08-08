import React from 'react';

export default function Header() {
  return (
    <header style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px'
    }}>
      <h1 style={{ margin: 0 }}>📝 Todo App</h1>
    </header>
  );
}
