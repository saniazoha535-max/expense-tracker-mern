import "../styles/ExpenseSummary.css";
import exportPDF from "../utils/exportPDF";

function ExpenseSummary({
  total,
  transactionCount,
  highestExpense,
  averageExpense,
  expenses,
}) {
  return (
    <div className="expense-summary">
      <h2>Expense Summary</h2>

      <div className="summary-item">
        <span>Total Expenses</span>
        <span>₹{total}</span>
      </div>

      <div className="summary-item">
        <span>Total Transactions</span>
        <span>{transactionCount}</span>
      </div>

      <div className="summary-item">
        <span>Highest Expense</span>
        <span>₹{highestExpense}</span>
      </div>

      <div className="summary-item">
        <span>Average Expense</span>
        <span>₹{averageExpense}</span>
      </div>

      <button
        className="download-pdf-btn"
        onClick={() => exportPDF(expenses)}
      >
        Download PDF
      </button>
    </div>
  );
}

export default ExpenseSummary;