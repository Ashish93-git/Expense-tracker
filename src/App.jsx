import React, { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import SummaryCards from "./components/SummaryCards";
import AddTransactionForm from "./components/AddTransactionForm";
import FilterSection from "./components/FilterSection";
import ExpenseBreakdown from "./components/ExpenseBreakdown";
import TransactionHistory from "./components/TransactionHistory";

const STORAGE_KEY = "expense_tracker_transactions_v1";

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [filters, setFilters] = useState({
    from: "",
    to: "",
    category: "All"
  });

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        setTransactions(JSON.parse(raw));
      } catch (e) {
        console.error("Failed to parse stored transactions", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  function addTransaction(tx) {
    setTransactions(prev => [tx, ...prev]);
  }

  function deleteTransaction(id) {
    setTransactions(prev => prev.filter(t => t.id !== id));
  }

  function applyFilters(list) {
    return list.filter(tx => {
      if (filters.category !== "All" && tx.category !== filters.category) return false;
      if (filters.from) {
        const f = new Date(filters.from);
        if (new Date(tx.date) < f) return false;
      }
      if (filters.to) {
        const t = new Date(filters.to);
        const tEnd = new Date(t);
        tEnd.setHours(23,59,59,999);
        if (new Date(tx.date) > tEnd) return false;
      }
      return true;
    });
  }

  const filteredTransactions = useMemo(() => applyFilters(transactions), [transactions, filters]);

  const totals = useMemo(() => {
    let income = 0, expenses = 0;
    for (const t of transactions) {
      if (t.type === "Income") income += Number(t.amount);
      else expenses += Number(t.amount);
    }
    return { income, expenses, balance: income - expenses };
  }, [transactions]);

  return (
    <div className="app-bg">
      <div className="container">
        <Header />
        <SummaryCards totals={totals} />
        <div className="layout">
          <div className="left-col">
            <AddTransactionForm onAdd={addTransaction} />
            <FilterSection filters={filters} setFilters={setFilters} />
            <TransactionHistory transactions={filteredTransactions} onDelete={deleteTransaction} />
          </div>
          <div className="right-col">
            <ExpenseBreakdown transactions={applyFilters(transactions)} />
          </div>
        </div>

        <footer className="footer">Built with React, Chart.js &amp; Normal CSS</footer>
      </div>
    </div>
  );
}
