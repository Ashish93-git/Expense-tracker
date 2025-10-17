import React from "react";

function Card({ title, amount, className, icon }) {
  return (
    <div className={`card ${className}`}>
      <div>
        <div className="label">{title}</div>
        <div className="amount">₹ {Number(amount).toLocaleString()}</div>
      </div>
      <div style={{ width:56, height:56, borderRadius:12, background: "rgba(255,255,255,0.7)", display: "flex", alignItems:"center", justifyContent:"center" }}>
        {icon}
      </div>
    </div>
  );
}

export default function SummaryCards({ totals }) {
  return (
    <div className="summary-grid">
      <Card title="Total Income (₹)" amount={totals.income} className="gradient-green" icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M5 10l7-7 7 7" stroke="#059669" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"/></svg>} />
      <Card title="Total Expenses (₹)" amount={totals.expenses} className="gradient-red" icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M19 14l-7 7-7-7" stroke="#dc2626" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"/></svg>} />
      <Card title="Balance (₹)" amount={totals.balance} className="gradient-blue" icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 8c-3.866 0-7 1.79-7 4s3.134 4 7 4 7-1.79 7-4-3.134-4-7-4z" stroke="#1e40af" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"/></svg>} />
    </div>
  );
}
