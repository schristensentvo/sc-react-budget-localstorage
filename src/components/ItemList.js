import React from 'react';

function formatPrice(n) {
  return n.toLocaleString(undefined, { style: 'currency', currency: 'USD' });
}

export default function ItemList({ items, users, onRemove }) {
  const userById = Object.fromEntries(users.map(u => [u.id, u]));

  if (items.length === 0) {
    return <div className="meta">No items yet.</div>;
  }

  return (
    <div className="item-list">
      {items.map(item => (
        <div className="item" key={item.id}>
          <div>
            <div><strong>{item.description}</strong></div>
            <div className="meta">{userById[item.userId]?.name ?? 'Unknown user'}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div><strong>{formatPrice(Number(item.price))}</strong></div>
            <div style={{ marginTop: 6 }}>
              <button className="secondary" onClick={() => onRemove(item.id)}>Remove</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}