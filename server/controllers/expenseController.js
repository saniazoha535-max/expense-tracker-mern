const Expense = require("../models/Expense");

// ================= ADD EXPENSE =================
const addExpense = async (req, res) => {
  try {
    const {
      title,
      amount,
      category,
      date,
      pinned,
      dueDate,
      reminder,
    } = req.body;

    if (!title || !amount || !category) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    const expense = await Expense.create({
      user: req.user.id,
      title,
      amount,
      category,
      date,
      pinned,
      dueDate,
      reminder,
      receipt: req.file ? req.file.path : "",
    });

    res.status(201).json({
      message: "Expense Added Successfully",
      expense,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ================= GET ALL EXPENSES =================
const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json(expenses);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// ================= MARK REMINDER AS PAID =================

const markReminderPaid = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({
        message: "Expense not found",
      });
    }

    if (expense.user.toString() !== req.user.id) {
      return res.status(401).json({
        message: "Not Authorized",
      });
    }

    expense.reminder = false;

    await expense.save();

    res.status(200).json({
      message: "Bill marked as paid successfully.",
      expense,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// ================= UPDATE EXPENSE =================
const updateExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({
        message: "Expense not found",
      });
    }

    if (expense.user.toString() !== req.user.id) {
      return res.status(401).json({
        message: "Not Authorized",
      });
    }

    expense.title = req.body.title;
    expense.amount = req.body.amount;
    expense.category = req.body.category;
    expense.date = req.body.date;
    expense.pinned = req.body.pinned;
    expense.dueDate = req.body.dueDate;
    expense.reminder = req.body.reminder;

    // Only replace receipt if a new image is uploaded
    if (req.file) {
      expense.receipt = req.file.path;
    }

    await expense.save();

    res.status(200).json({
      message: "Expense Updated Successfully",
      expense,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ================= TOGGLE PIN =================
const togglePin = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({
        message: "Expense not found",
      });
    }

    if (expense.user.toString() !== req.user.id) {
      return res.status(401).json({
        message: "Not Authorized",
      });
    }

    expense.pinned = !expense.pinned;

    await expense.save();

    res.status(200).json({
      message: "Pin Updated",
      expense,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ================= DELETE EXPENSE =================
const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({
        message: "Expense not found",
      });
    }

    if (expense.user.toString() !== req.user.id) {
      return res.status(401).json({
        message: "Not Authorized",
      });
    }

    await Expense.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Expense Deleted Successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addExpense,
  getExpenses,
  updateExpense,
  deleteExpense,
  togglePin,
  markReminderPaid,
};