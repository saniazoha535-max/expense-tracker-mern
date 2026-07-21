import ExpenseCard from "./ExpenseCard";

function ExpenseList({
  expenses,
  deleteExpense,
  startEditing,
  togglePin,
}) {
  return (
    <div>
      <h2>Expenses</h2>

      {expenses.map((expense) => (
        <ExpenseCard
          key={expense._id}
          expense={expense}
          deleteExpense={deleteExpense}
          startEditing={startEditing}
          togglePin={togglePin}
        />
      ))}
    </div>
  );
}

export default ExpenseList;