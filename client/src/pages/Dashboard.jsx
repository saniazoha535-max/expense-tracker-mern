import "../styles/app.css";
import { useState, useEffect, useRef } from "react";
import {
  getExpenses,
  addExpense as addExpenseAPI,
  updateExpense as updateExpenseAPI,
  deleteExpense as deleteExpenseAPI,
  togglePin as togglePinAPI,
} from "../services/expenseService";
import { useNavigate } from "react-router-dom";

import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import ExpenseSummary from "../components/ExpenseSummary";
import SearchBar from "../components/SearchBar";
import Budget from "../components/Budget";
import Reminder from "../components/Reminder";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ConfirmModal from "../components/ConfirmModal";

import { toast } from "react-toastify";
import { useTheme } from "../context/ThemeContext";

function Dashboard() {
  const { darkMode, toggleDarkMode } = useTheme();
  const navigate = useNavigate();
  const formRef = useRef(null);

  const user =
    JSON.parse(localStorage.getItem("user")) || {};

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
    } else {
      fetchExpenses();
    }
  }, [navigate]);

  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  const [editingExpense, setEditingExpense] =
    useState(null);

  const [searchText, setSearchText] =
    useState("");

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const [selectedSort, setSelectedSort] =
    useState("latest");

  const [budget, setBudget] = useState(5000);

  // NEW STATES FOR DELETE MODAL
  const [showDeleteModal, setShowDeleteModal] =
    useState(false);

  const [expenseToDelete, setExpenseToDelete] =
    useState(null);

  async function fetchExpenses() {
    try {
      setLoading(true);

      const { data } = await getExpenses();

      setExpenses(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  }

  const total = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  const transactionCount = expenses.length;

  const highestExpense =
    expenses.length > 0
      ? Math.max(
          ...expenses.map(
            (expense) => expense.amount
          )
        )
      : 0;

  const averageExpense =
    expenses.length > 0
      ? total / expenses.length
      : 0;

  const filteredExpenses = expenses.filter(
    (expense) => {
      const search =
        searchText.toLowerCase();

      const matchesSearch =
        expense.title
          .toLowerCase()
          .includes(search) ||
        expense.category
          .toLowerCase()
          .includes(search);

      const matchesCategory =
        selectedCategory === "All" ||
        expense.category ===
          selectedCategory;

      return (
        matchesSearch &&
        matchesCategory
      );
    }
  );

  let processedExpenses = [...filteredExpenses];

  if (selectedSort === "highest") {
    processedExpenses.sort(
      (a, b) => b.amount - a.amount
    );
  }

  if (selectedSort === "lowest") {
    processedExpenses.sort(
      (a, b) => a.amount - b.amount
    );
  }

  if (selectedSort === "latest") {
    processedExpenses.sort(
      (a, b) =>
        new Date(b.date) -
        new Date(a.date)
    );
  }

  if (selectedSort === "oldest") {
    processedExpenses.sort(
      (a, b) =>
        new Date(a.date) -
        new Date(b.date)
    );
  }

  if (selectedSort === "az") {
    processedExpenses.sort((a, b) =>
      a.title.localeCompare(b.title)
    );
  }

  if (selectedSort === "za") {
    processedExpenses.sort((a, b) =>
      b.title.localeCompare(a.title)
    );
  }

  // Keep pinned expenses at the top
  processedExpenses.sort((a, b) => {
    if (a.pinned === b.pinned) return 0;

    return a.pinned ? -1 : 1;
  });
async function addExpense(formData) {
  try {
    if (editingExpense) {
      await updateExpenseAPI(
        editingExpense._id,
        formData
      );

      toast.success("Expense Updated Successfully ✏️");

      setEditingExpense(null);
    } else {
      await addExpenseAPI(formData);

      toast.success("Expense Added Successfully 🎉");
    }

    await fetchExpenses();

  } catch (error) {
    toast.error("Something went wrong!");
    console.log(error);
  }
}

  // OPEN DELETE MODAL
  function deleteExpense(id) {
    setExpenseToDelete(id);
    setShowDeleteModal(true);
  }

  // CONFIRM DELETE
  async function confirmDeleteExpense() {
    try {
      await deleteExpenseAPI(expenseToDelete);

      toast.success("Expense Deleted 🗑️");

      await fetchExpenses();
    } catch (error) {
      toast.error("Delete Failed!");

      console.log(error);
    } finally {
      setShowDeleteModal(false);
      setExpenseToDelete(null);
    }
  }

  function startEditing(expense) {
    setEditingExpense(expense);

    setTimeout(() => {
      formRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });

      formRef.current?.classList.add(
        "editing-highlight"
      );

      setTimeout(() => {
        formRef.current?.classList.remove(
          "editing-highlight"
        );
      }, 2000);
    }, 100);
  }

  async function togglePin(id) {
    try {
      await togglePinAPI(id);

      toast.success("Pin Updated ⭐");

      await fetchExpenses();
    } catch (error) {
      toast.error(
        "Unable to Pin Expense"
      );

      console.log(error);
    }
  }

  function exportToCSV() {
    const headers = [
      "Title",
      "Amount",
      "Category",
      "Date",
    ];

    const rows = expenses.map((exp) => [
      exp.title,
      exp.amount,
      exp.category,
      exp.date,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv",
    });

    const url =
      window.URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = "expenses.csv";
    a.click();

    window.URL.revokeObjectURL(url);
  }
    if (loading) {
    return (
      <div className="app">
        <h2
          style={{
            textAlign: "center",
            marginTop: "50px",
          }}
        >
          Loading Expenses...
        </h2>
      </div>
    );
  }

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <Navbar
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
        handleLogout={handleLogout}
        user={user}
      />

      <div className="dashboard">
        <div className="top-section">
         <ExpenseSummary
          total={total}
          transactionCount={transactionCount}
          highestExpense={highestExpense}
          averageExpense={averageExpense}
          expenses={expenses}
        />
            <Budget
            budget={budget}
            setBudget={setBudget}
            total={total}
          />
        </div>

        <Reminder
          expenses={expenses}
          fetchExpenses={fetchExpenses}
        />

        <SearchBar
          searchText={searchText}
          setSearchText={setSearchText}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedSort={selectedSort}
          setSelectedSort={setSelectedSort}
        />

        <div ref={formRef}>
          <ExpenseForm
            addExpense={addExpense}
            editingExpense={editingExpense}
            cancelEdit={() => setEditingExpense(null)}
          />
        </div>

        <div className="action-buttons">
          <button
            className="analytics-btn"
            onClick={() => navigate("/analytics")}
          >
            📊 View Analytics
          </button>

          <button
            className="export-btn"
            onClick={exportToCSV}
          >
            📥 Export CSV
          </button>
        </div>

        <ExpenseList
          expenses={processedExpenses}
          deleteExpense={deleteExpense}
          startEditing={startEditing}
          togglePin={togglePin}
        />
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={showDeleteModal}
        title="Delete Expense?"
        message="This expense will be permanently deleted. This action cannot be undone."
        onCancel={() => {
          setShowDeleteModal(false);
          setExpenseToDelete(null);
        }}
        onConfirm={confirmDeleteExpense}
      />

      <Footer />
    </div>
  );
}

export default Dashboard;