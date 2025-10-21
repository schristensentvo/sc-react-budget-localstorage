import React, { useEffect, useState } from 'react';
import AddUserForm from './components/AddUserForm';
import AddItemForm from './components/AddItemForm';
import UserTotals from './components/UserTotals';
import ItemList from './components/ItemList';

const USERS_KEY = 'budget_users_v1';
const ITEMS_KEY = 'budget_items_v1';

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load', key, e);
    return fallback;
  }
}

function saveToStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save', key, e);
  }
}

export default function App() {
  const [users, setUsers] = useState(() => loadFromStorage(USERS_KEY, []));
  const [items, setItems] = useState(() => loadFromStorage(ITEMS_KEY, []));

  useEffect(() => saveToStorage(USERS_KEY, users), [users]);
  useEffect(() => saveToStorage(ITEMS_KEY, items), [items]);

  function addUser(name) {
    const trimmed = name.trim();
    if (!trimmed) return;
    // prevent duplicate names
    if (users.some(u => u.name.toLowerCase() === trimmed.toLowerCase())) {
      alert('A user with that name already exists.');
      return;
    }
    const newUser = { id: `${Date.now()}_${Math.random().toString(36).slice(2)}`, name: trimmed };
    setUsers(prev => [...prev, newUser]);
  }

  function removeUser(userId) {
    const assigned = items.filter(i => i.userId === userId);
    if (assigned.length > 0) {
      alert('Cannot remove a user that has assigned items. Remove or reassign their items first.');
      return;
    }
    setUsers(prev => prev.filter(u => u.id !== userId));
  }

  function addItem({ description, price, userId }) {
    const desc = description.trim();
    const value = Number(price);
    if (!desc) {
      alert('Description is required.');
      return;
    }
    if (!userId) {
      alert('You must assign an item to a user.');
      return;
    }
    if (!Number.isFinite(value) || value <= 0) {
      alert('Price must be a positive number.');
      return;
    }
    const newItem = {
      id: `${Date.now()}_${Math.random().toString(36).slice(2)}`,
      description: desc,
      price: value,
      userId
    };
    setItems(prev => [newItem, ...prev]);
  }

  function removeItem(itemId) {
    setItems(prev => prev.filter(i => i.id !== itemId));
  }

  // totals
  const totalsByUser = users.map(u => {
    const total = items.filter(i => i.userId === u.id).reduce((s, it) => s + Number(it.price), 0);
    return { ...u, total };
  });
  const overallTotal = items.reduce((s, it) => s + Number(it.price), 0);

  return (
    <div className="container">
      <div className="header">
        <h1>Budget Tracker</h1>
        <div className="meta">Local Storage • Items must have a user</div>
      </div>

      <div className="grid">
        <div>
          <div className="card">
            <h2>Users</h2>
            <AddUserForm onAdd={addUser} />
            <div className="users-list" style={{ marginTop: 12 }}>
              {users.length === 0 && <div className="meta">No users yet. Add one above.</div>}
              {users.map(u => (
                <div className="user-item" key={u.id}>
                  <div>
                    <strong>{u.name}</strong>
                    <div className="meta">{items.filter(i => i.userId === u.id).length} items</div>
                  </div>
                  <div>
                    <button className="secondary" onClick={() => removeUser(u.id)}>Remove</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ marginTop: 16 }}>
            <h2>Add Item</h2>
            <AddItemForm users={users} onAdd={addItem} />
          </div>

          <div className="card" style={{ marginTop: 16 }}>
            <h2>Items</h2>
            <ItemList items={items} users={users} onRemove={removeItem} />
          </div>
        </div>

        <div>
          <div className="card">
            <h2>Totals</h2>
            <UserTotals totalsByUser={totalsByUser} overallTotal={overallTotal} />
          </div>

          <div className="card" style={{ marginTop: 16 }}>
            <h3>Quick Actions</h3>
            <p className="meta">Reset all data:</p>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="danger" onClick={() => {
                if (window.confirm('Delete all users and items? This cannot be undone.')) {
                  setUsers([]);
                  setItems([]);
                }
              }}>Reset all</button>
              <button className="secondary" onClick={() => {
                // sample data
                const u1 = { id: 'u1', name: 'Alice' };
                const u2 = { id: 'u2', name: 'Bob' };
                setUsers([u1, u2]);
                setItems([
                  { id: 'i1', description: 'Groceries', price: 45.5, userId: 'u1' },
                  { id: 'i2', description: 'Dinner', price: 60, userId: 'u2' },
                  { id: 'i3', description: 'Taxi', price: 22.3, userId: 'u1' }
                ]);
              }}>Load sample data</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}