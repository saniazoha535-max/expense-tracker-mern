import "../styles/ExpenseForm.css";
import { useState, useEffect, useRef } from "react";

function ExpenseForm({
  addExpense,
  editingExpense,
  cancelEdit,
}) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [receipt, setReceipt] = useState(null);
  const [preview, setPreview] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [reminder, setReminder] = useState(false);

  const fileInputRef = useRef(null);

  useEffect(() => {
    if (editingExpense) {
      setTitle(editingExpense.title);
      setAmount(editingExpense.amount);
      setCategory(editingExpense.category);

      // Existing Cloudinary image URL
      setPreview(editingExpense.receipt || "");
      setReceipt(null);

      setDueDate(editingExpense.dueDate || "");
      setReminder(editingExpense.reminder || false);
    } else {
      setTitle("");
      setAmount("");
      setCategory("");
      setReceipt(null);
      setPreview("");
      setDueDate("");
      setReminder(false);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }, [editingExpense]);

  function handleReceiptUpload(e) {
    const file = e.target.files[0];

    if (!file) return;

    setReceipt(file);

    // Local preview
    setPreview(URL.createObjectURL(file));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (
      title.trim() === "" ||
      !amount ||
      amount <= 0 ||
      category === ""
    ) {
      alert("Please fill all fields correctly.");
      return;
    }

    const formData = new FormData();

    formData.append("title", title.trim());
    formData.append("amount", Number(amount));
    formData.append("category", category);

    formData.append(
      "date",
      editingExpense
        ? editingExpense.date
        : new Date().toISOString()
    );

    formData.append("dueDate", dueDate);
    formData.append("reminder", reminder);

    if (receipt) {
      formData.append("receipt", receipt);
    }

    addExpense(formData);

    setTitle("");
    setAmount("");
    setCategory("");
    setReceipt(null);
    setPreview("");
    setDueDate("");
    setReminder(false);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  return (
    <div className="expense-form">
      <h2>
        {editingExpense
          ? "✏️ Editing Expense"
          : "➕ Add New Expense"}
      </h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter expense"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Select Category</option>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Shopping">Shopping</option>
          <option value="Bills">Bills</option>
          <option value="Entertainment">
            Entertainment
          </option>
          <option value="Others">Others</option>
        </select>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleReceiptUpload}
        />

        {preview && (
          <img
            src={preview}
            alt="Receipt Preview"
            className="receipt-preview"
          />
        )}

        <label>Due Date</label>

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <label className="checkbox">
          <input
            type="checkbox"
            checked={reminder}
            onChange={(e) =>
              setReminder(e.target.checked)
            }
          />
          Enable Reminder
        </label>

        <button type="submit">
          {editingExpense
            ? "💾 Update Expense"
            : "➕ Add Expense"}
        </button>

        {editingExpense && (
          <button
            type="button"
            className="cancel-btn"
            onClick={cancelEdit}
          >
            ❌ Cancel
          </button>
        )}
      </form>
    </div>
  );
}

export default ExpenseForm;