import API from "../api/axios";

// Get all expenses
export const getExpenses = () => API.get("/expenses");

// Add expense
export const addExpense = (expense) =>
  API.post("/expenses", expense);

// Update expense
export const updateExpense = (id, expense) =>
  API.put(`/expenses/${id}`, expense);

// Delete expense
export const deleteExpense = (id) =>
  API.delete(`/expenses/${id}`);

export const togglePin = (id) =>
  API.put(`/expenses/${id}/pin`);