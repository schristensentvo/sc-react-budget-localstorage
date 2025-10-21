import React from 'react';

function formatPrice(n) {
  return n.toLocaleString(undefined, { style: 'currency', currency: 'USD' });
}

export default function UserTotals({ totalsByUser, overallTotal }) {
  return (
    <>
      {totalsByUser.length === 0 && <div className="meta">No users to show totals for.</div>}
      <div className="totals">
        {totalsByUser.map(u => (
          <div key={u.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <strong>{u.name}</strong>
              <div className="meta">{u.total ? `${u.total.toFixed(2)} across items` : 'No items'}</div>
            </div>
            <div><strong>{formatPrice(u.total)}</strong></div>
          </div>
        ))}
      </div>

      <hr style={{ margin: '12px 0' }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div><strong>Overall total</strong></div>
        <div><strong>{formatPrice(overallTotal)}</strong></div>
      </div>
    </>
  );
}