import { useTheme } from "../context/ThemeContext";
function Reports() {
 const { darkMode } = useTheme();
  return (
    <div className={darkMode ? "app dark" : ""}>
    <div className="page-container">
      <h1>📊 Reports</h1>

      <p>
        Here you'll be able to view:
      </p>

      <ul>
        <li>Monthly Reports</li>
        <li>Yearly Reports</li>
        <li>Category Analysis</li>
        <li>Download PDF Reports</li>
      </ul>
    </div></div>
  );
}

export default Reports;