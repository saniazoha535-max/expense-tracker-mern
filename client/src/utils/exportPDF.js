import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const exportPDF = (expenses) => {
  const doc = new jsPDF();

  // Title
  doc.setFontSize(20);
  doc.text("Expense Tracker Report", 14, 20);

  // Export Date
  const exportDate = new Date().toLocaleDateString();

  doc.setFontSize(12);
  doc.text(`Export Date: ${exportDate}`, 14, 30);

  // Total Expenses
  const totalAmount = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );

  doc.text(`Total Expenses: Rs. ${totalAmount}`, 14, 40);

  // Total Transactions
  doc.text(`Total Transactions: ${expenses.length}`, 14, 50);

  // Expense Table
  const tableColumn = [
    "Title",
    "Amount",
    "Category",
    "Date",
  ];

  const tableRows = expenses.map((expense) => [
    expense.title,
    `Rs. ${expense.amount}`,
    expense.category,
    new Date(expense.date).toLocaleDateString(),
  ]);

  autoTable(doc, {
    startY: 60,
    head: [tableColumn],
    body: tableRows,
  });

  // Save PDF
  doc.save("Expense-Report.pdf");
};

export default exportPDF;