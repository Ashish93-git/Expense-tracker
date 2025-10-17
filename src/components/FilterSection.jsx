import React from "react";

const categories = ["All", "Food", "Travel", "Bills", "Shopping", "Salary", "Entertainment", "Other"];

export default function FilterSection({ filters, setFilters }) {
  function update(k, v) { setFilters(prev => ({ ...prev, [k]: v })); }

  return (
    <div className="section">
      <h2>Filter Transactions</h2>
      <div className="filters" style={{ marginTop: 8 }}>
        <input className="date" type="date" value={filters.from} onChange={e=>update("from", e.target.value)} />
        <input className="date" type="date" value={filters.to} onChange={e=>update("to", e.target.value)} />
        <select className="select" value={filters.category} onChange={e=>update("category", e.target.value)}>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
    </div>
  );
}
