import "../styles/Analytics.css";
import { useState, useEffect } from "react";
import API from "../api/axios";

import ExpenseChart from "../components/ExpenseChart";
import MonthlyChart from "../components/MonthlyChart";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import { useTheme } from "../context/ThemeContext";

function Analytics() {
  const { darkMode, toggleDarkMode } = useTheme();

  // State for expenses
  const [expenses, setExpenses] = useState([]);

  // User and Budget
  const user =
    JSON.parse(localStorage.getItem("user")) || {};

  const budget =
    Number(localStorage.getItem("budget")) || 0;

  // Fetch Expenses from Backend
  useEffect(() => {
    fetchExpenses();
  }, []);

  async function fetchExpenses() {
    try {
      const { data } = await API.get("/expenses");
      setExpenses(data);
    } catch (error) {
      console.log("Failed to fetch expenses:", error);
    }
  }

  // Total Amount Spent
  const totalSpent = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );

  // Average Expense
  const averageExpense =
    expenses.length > 0
      ? (totalSpent / expenses.length).toFixed(2)
      : 0;

  // Highest Expense
  const highestExpense =
    expenses.length > 0
      ? Math.max(
          ...expenses.map((expense) =>
            Number(expense.amount)
          )
        )
      : 0;

  // Total Transactions
  const totalTransactions = expenses.length;

  // Remaining Budget
  const remainingBudget = budget - totalSpent;

  // Budget Utilization
  const budgetUsed =
    budget > 0
      ? ((totalSpent / budget) * 100).toFixed(0)
      : 0;

  // Top Spending Category
  const categoryTotals = {};

  expenses.forEach((expense) => {
    categoryTotals[expense.category] =
      (categoryTotals[expense.category] || 0) +
      Number(expense.amount);
  });

  const topCategory =
    Object.keys(categoryTotals).length > 0
      ? Object.keys(categoryTotals).reduce((a, b) =>
          categoryTotals[a] >
          categoryTotals[b]
            ? a
            : b
        )
      : "N/A";

  // Logout Function
  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  }

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <Navbar
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
        handleLogout={handleLogout}
        user={user}
      />

      <div className="analytics-container">

        <h1 className="analytics-title">
          📊 Analytics Dashboard
        </h1>

        <p className="analytics-subtitle">
          Visualize your expenses and monitor your spending habits.
        </p>

        {/* Analytics Cards */}

        <div className="analytics-cards">

          <div className="analytics-card">
            <h3>Total Spent</h3>
            <p>Rs. {totalSpent}</p>
          </div>

          <div className="analytics-card">
            <h3>Top Category</h3>
            <p>{topCategory}</p>
          </div>

          <div className="analytics-card">
            <h3>Budget Used</h3>
            <p>{budgetUsed}%</p>
          </div>

          <div className="analytics-card">
            <h3>Average Expense</h3>
            <p>Rs. {averageExpense}</p>
          </div>

        </div>

        {/* Expense Distribution */}

        <div className="chart-card">

          <h2>🥧 Expense Distribution</h2>

          <p>
            This chart shows how your expenses are
            distributed across different categories.
          </p>

          <div className="chart-wrapper">
            <ExpenseChart expenses={expenses} />
          </div>

        </div>

        {/* Monthly Trends */}

        <div className="chart-card">

          <h2>📈 Monthly Expense Trends</h2>

          <p>
            Analyze your spending pattern month by month.
          </p>

          <div className="chart-wrapper">
            <MonthlyChart expenses={expenses} />
          </div>

        </div>

        {/* Spending Insights */}

        <div className="chart-card">

          <h2>💡 Spending Insights</h2>

          <div className="insights-grid">

            <div className="insight-box">
              <h3>Highest Expense</h3>
              <p>Rs. {highestExpense}</p>
            </div>

            <div className="insight-box">
              <h3>Remaining Budget</h3>
              <p>Rs. {remainingBudget}</p>
            </div>

            <div className="insight-box">
              <h3>Total Transactions</h3>
              <p>{totalTransactions}</p>
            </div>

            <div className="insight-box">
              <h3>Top Category</h3>
              <p>{topCategory}</p>
            </div>

          </div>

        </div>

      </div>

      <Footer />
    </div>
  );
}

export default Analytics;