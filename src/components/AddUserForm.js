import React, { useState } from 'react';

export default function AddUserForm({ onAdd }) {
  const [name, setName] = useState('');
  return (
    <form onSubmit={e => {
      e.preventDefault();
      onAdd(name);
      setName('');
    }}>
      <div className="form-row">
        <input placeholder="User name" value={name} onChange={e => setName(e.target.value)} />
        <button type="submit">Add</button>
      </div>
    </form>
  );
}