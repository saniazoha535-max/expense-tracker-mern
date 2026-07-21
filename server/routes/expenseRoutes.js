const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

// NEW
const upload = require("../middleware/upload");

const {
  addExpense,
  getExpenses,
  updateExpense,
  deleteExpense,
  togglePin,
  markReminderPaid,
} = require("../controllers/expenseController");

// Create Expense
router.post(
  "/",
  protect,
  upload.single("receipt"),
  addExpense
);

// Get Expenses
router.get("/", protect, getExpenses);

// Update Expense
router.put(
  "/:id",
  protect,
  upload.single("receipt"),
  updateExpense
);
// Delete Expense
router.delete("/:id", protect, deleteExpense);

// Toggle Pin
router.put("/:id/pin", protect, togglePin);

// Mark Bill as Paid
router.put(
  "/:id/mark-paid",
  protect,
  markReminderPaid
);

module.exports = router;