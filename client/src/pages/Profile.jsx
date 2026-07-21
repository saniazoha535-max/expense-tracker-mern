import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import API from "../api/axios";
import { useTheme } from "../context/ThemeContext";
import "../styles/Profile.css";

function Profile() {
  const { darkMode } = useTheme();

  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  // Expense state
  const [expenses, setExpenses] = useState([]);

  // Budget (still stored in localStorage)
  const budget =
    Number(localStorage.getItem("budget")) || 0;

  // Total Expenses
  const totalExpenses = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );

  // Total Transactions
  const totalTransactions = expenses.length;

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
          categoryTotals[a] > categoryTotals[b]
            ? a
            : b
        )
      : "N/A";

  useEffect(() => {
    fetchProfile();
    fetchExpenses();
  }, []);

  // Fetch profile details
  async function fetchProfile() {
    try {
      const { data } = await API.get("/auth/profile");

      setFormData({
        name: data.name,
        email: data.email,
      });
    } catch (error) {
      toast.error("Unable to load profile.");
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  // Fetch expenses from MongoDB
  async function fetchExpenses() {
    try {
      const { data } = await API.get("/expenses");

      setExpenses(data);
    } catch (error) {
      console.log(error);
    }
  }

  // Update profile
  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const { data } = await API.put(
        "/auth/profile",
        formData
      );

      toast.success(data.message);

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );
    } catch (error) {
      toast.error("Profile update failed.");
      console.log(error);
    }
  }

  if (loading) {
    return (
      <div className={darkMode ? "app dark" : "app"}>
        <div className="page-container">
          <h2>Loading Profile...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div className="page-container">

        <div className="profile-card">

          <div className="profile-avatar">
            {formData.name.charAt(0).toUpperCase()}
          </div>

          <h2>My Profile</h2>

          <p className="profile-email">
            {formData.email}
          </p>

          <form onSubmit={handleSubmit}>

            <label>Name</label>

            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  name: e.target.value,
                })
              }
            />

            <label>Email</label>

            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  email: e.target.value,
                })
              }
            />

            <button type="submit">
              💾 Save Changes
            </button>

          </form>

          {/* Expense Statistics */}

          <div className="profile-stats">

            <h3>Expense Statistics</h3>

            <div className="stats-grid">

              <div className="stat-box">
                <h4>Total Expenses</h4>
                <p>Rs. {totalExpenses}</p>
              </div>

              <div className="stat-box">
                <h4>Total Transactions</h4>
                <p>{totalTransactions}</p>
              </div>

              <div className="stat-box">
                <h4>Current Budget</h4>
                <p>Rs. {budget}</p>
              </div>

              <div className="stat-box">
                <h4>Top Category</h4>
                <p>{topCategory}</p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Profile;