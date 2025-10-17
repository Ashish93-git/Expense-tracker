import React from "react";

export default function TransactionHistory({ transactions, onDelete }) {
  return (
    <div className="section">
      <h2>Transaction History</h2>
      <div style={{ marginTop:12 }}>
        {transactions.length === 0 ? <div style={{ color:"#6b7280" }}>No transactions to show.</div> :
          <div className="tx-list">
            {transactions.map(tx => (
              <div key={tx.id} className="tx-item">
                <div className="tx-left">
                  <div className="tx-badge">{tx.type === "Income" ? "+" : "-"}</div>
                  <div>
                    <div className="tx-title">{tx.title}</div>
                    <div className="tx-meta">{tx.category} • {new Date(tx.date).toLocaleDateString()}</div>
                  </div>
                </div>

                <div style={{ display:"flex", alignItems:"center", gap:14 }}>
                  <div style={{ fontWeight:700, color: tx.type === "Income" ? "#059669" : "#dc2626" }}>₹ {Number(tx.amount).toLocaleString()}</div>
                  <button className="delete" onClick={() => onDelete(tx.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        }
      </div>
    </div>
  );
}
