import "../styles/Budget.css";

function Budget({ budget, setBudget, total }) {
  const remaining = budget - total;
  const isOverBudget = total > budget;

  const percentage =
    budget > 0 ? Math.min((total / budget) * 100, 100) : 0;

  return (
    <div className="budget-card">
      <div className="budget-header">
        <h2>💰 Budget Tracker</h2>
      </div>

      <div className="budget-input">
        <label>Monthly Budget</label>
        <input
          type="number"
          placeholder="Enter your budget"
          value={budget}
          onChange={(e) => setBudget(Number(e.target.value))}
        />
      </div>

      <div className="budget-progress">
        <div
          className={`progress-fill ${isOverBudget ? "danger" : ""}`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>

      <div className="budget-info">
        <div className="info-box">
          <span>Total Spent</span>
          <h3>₹{total}</h3>
        </div>

        <div className="info-box">
          <span>Budget</span>
          <h3>₹{budget}</h3>
        </div>

        <div className="info-box">
          <span>Remaining</span>
          <h3 className={remaining < 0 ? "negative" : "positive"}>
            ₹{remaining}
          </h3>
        </div>
      </div>

      {isOverBudget && (
        <div className="warning-box">
          ⚠️ You have exceeded your monthly budget!
        </div>
      )}
    </div>
  );
}

export default Budget;