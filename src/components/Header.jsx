import React from "react";

export default function Header() {
  return (
    <div className="header">
      <div>
        <h1 className="title">Expense Tracker</h1>
        <div className="subtitle">Manage your finances with ease</div>
      </div>
      <div className="today">
        <div className="muted">Today</div>
        <div className="chip">{new Date().toLocaleDateString()}</div>
      </div>
    </div>
  );
}
