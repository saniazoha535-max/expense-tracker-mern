import "../styles/ExpenseCard.css";

function ExpenseCard({
  expense,
  deleteExpense,
  startEditing,
  togglePin,
}) {
  return (
    <div
      className={`expense-card ${
        expense.pinned ? "pinned" : ""
      }`}
    >
      <div className="expense-header">
        <h3>{expense.title}</h3>

        <button
          className="pin-btn"
          onClick={() => togglePin(expense._id)}
          title={
            expense.pinned
              ? "Unpin Expense"
              : "Pin Expense"
          }
        >
          {expense.pinned ? "⭐" : "☆"}
        </button>
      </div>

      <p>₹{expense.amount}</p>

      <p>{expense.category}</p>

      <p>
        {expense.date
          ? new Date(expense.date).toLocaleDateString()
          : "No date"}
      </p>

      {expense.receipt && (
        <img
          src={expense.receipt}
          alt="Receipt"
          className="receipt-image"
        />
      )}

      <div className="expense-actions">
        {/* <button
          onClick={() => startEditing(expense)}
        >
          Edit
        </button> */}
        <button
  onClick={() => {
    console.log("Edit clicked");
    console.log(expense);
    startEditing(expense);
  }}
>
  Edit
</button>

        <button
          onClick={() =>
            deleteExpense(expense._id)
          }
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default ExpenseCard;