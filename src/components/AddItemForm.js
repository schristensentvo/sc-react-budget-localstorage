import React, { useState } from 'react';

export default function AddItemForm({ users, onAdd }) {
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [userId, setUserId] = useState(users.length ? users[0].id : '');

  // keep selected user in sync if users change
  React.useEffect(() => {
    if (users.length && !users.some(u => u.id === userId)) {
      setUserId(users[0].id);
    }
  }, [users, userId]);

  return (
    <form onSubmit={e => {
      e.preventDefault();
      onAdd({ description, price: parseFloat(price), userId });
      setDescription('');
      setPrice('');
    }}>
      <div className="form-row">
        <input placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
      </div>
      <div className="form-row">
        <input placeholder="Price (e.g. 12.50)" value={price} onChange={e => setPrice(e.target.value)} type="number" step="0.01" />
        <select value={userId} onChange={e => setUserId(e.target.value)}>
          <option value="">-- assign to --</option>
          {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
        </select>
        <button type="submit">Add Item</button>
      </div>
      {users.length === 0 && <div className="meta">Add at least one user before adding items.</div>}
    </form>
  );
}