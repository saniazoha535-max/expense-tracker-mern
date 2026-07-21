import "../styles/Reminder.css";
import API from "../api/axios";
import { toast } from "react-toastify";

function Reminder({ expenses, fetchExpenses }) {
  const reminders = expenses
    .filter(
      (expense) =>
        expense.reminder && expense.dueDate
    )
    .sort(
      (a, b) =>
        new Date(a.dueDate) -
        new Date(b.dueDate)
    );

  const today = new Date();

  function getStatus(dueDate) {
    const due = new Date(dueDate);

    due.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    const diff = Math.ceil(
      (due - today) / (1000 * 60 * 60 * 24)
    );

    if (diff < 0) {
      return {
        text: "🔴 Overdue",
        className: "overdue",
      };
    }

    if (diff === 0) {
      return {
        text: "🟡 Due Today",
        className: "today",
      };
    }

    if (diff <= 7) {
      return {
        text: `🟢 Due in ${diff} day${
          diff > 1 ? "s" : ""
        }`,
        className: "upcoming",
      };
    }

    return {
      text: `📅 Due in ${diff} days`,
      className: "future",
    };
  }

  // Mark bill as paid
  async function handleMarkAsPaid(id) {
    try {
      await API.put(`/expenses/${id}/mark-paid`);

      toast.success("Bill marked as paid!");

      // Refresh the expenses list
      if (fetchExpenses) {
        fetchExpenses();
      }
    } catch (error) {
      console.log("Error:", error.response?.data || error);
      toast.error("Failed to update reminder.");
    }
  }

  return (
    <div className="reminder-card">
      <h2>🔔 Upcoming Bill Reminders</h2>

      <div className="reminder-list">
        {reminders.length === 0 ? (
          <p className="no-reminders">
            No reminders available.
          </p>
        ) : (
          reminders.map((expense) => {
            const status = getStatus(expense.dueDate);

            return (
              <div
                className="reminder-item"
                key={expense._id}
              >
                <div className="reminder-info">
                  <h3>{expense.title}</h3>

                  <p>💰 ₹{expense.amount}</p>

                  <p>📂 {expense.category}</p>

                  <p>
                    📅{" "}
                    {new Date(
                      expense.dueDate
                    ).toLocaleDateString()}
                  </p>

                  <span
                    className={`status ${status.className}`}
                  >
                    {status.text}
                  </span>

                  <button
                    className="paid-btn"
                    onClick={() =>
                      handleMarkAsPaid(expense._id)
                    }
                  >
                    Mark as Paid
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default Reminder;