import React, { useState } from "react";

export default function AddTransactionForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [type, setType] = useState("Expense");

  function resetForm() {
    setTitle("");
    setAmount("");
    setCategory("Food");
    setDate(new Date().toISOString().slice(0, 10));
    setType("Expense");
  }

  function handleAdd(e) {
    e.preventDefault(); // ✅ prevent page reload

    if (!title.trim() || !amount) {
      alert("Please enter title and amount");
      return;
    }

    const tx = {
      id: Math.random().toString(36).slice(2, 9),
      title: title.trim(),
      amount: Number(amount),
      category,
      date,
      type,
    };
    console.log("Adding TX", tx);
    onAdd(tx); // ✅ send to App.jsx
    resetForm(); // clear form
  }

  return (
    <div className="section">
      <h2>Add Transaction</h2>
      <form onSubmit={handleAdd}>
        <div className="form-row">
          <input
            type="text"
            placeholder="Title (e.g. Grocery shopping)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="number"
            placeholder="Amount (₹)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div className="form-row">
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option>Food</option>
            <option>Shopping</option>
            <option>Travel</option>
            <option>Entertainment</option>
            <option>Other</option>
          </select>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div className="form-row" style={{ marginTop: 10 }}>
          <button
            type="button"
            className={type === "Expense" ? "active" : ""}
            onClick={() => setType("Expense")}
          >
            Expense
          </button>
          <button
            type="button"
            className={type === "Income" ? "active" : ""}
            onClick={() => setType("Income")}
          >
            Income
          </button>

          <button type="submit" className="add-btn">
            Add Transaction
          </button>
        </div>
      </form>
    </div>
  ); 

}