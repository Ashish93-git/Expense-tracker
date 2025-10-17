import React from "react";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

import { Pie } from "react-chartjs-2";

export default function ExpenseBreakdown({ transactions }) {
  const expenses = transactions.filter(t => t.type === "Expense");

  const grouped = expenses.reduce((acc, tx) => {
    acc[tx.category] = (acc[tx.category] || 0) + Number(tx.amount);
    return acc;
  }, {});

  const data = {
    labels: Object.keys(grouped),
    datasets: [
      {
        label: "Expenses by Category",
        data: Object.values(grouped),
        backgroundColor: [
          "#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0",
          "#9966FF", "#FF9F40", "#66FF66"
        ],
        borderWidth: 1
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "bottom" },
      title: { display: true, text: "Expense Breakdown" }
    }
  };

  return (
    <div className="section">
      <h2>Expense Breakdown</h2>
      {expenses.length > 0 ? (
        <Pie data={data} options={options} />
      ) : (
        <p>No expenses to display.</p>
      )}
    </div>
  );
}
