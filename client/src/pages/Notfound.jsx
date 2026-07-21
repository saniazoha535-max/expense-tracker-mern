import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
function NotFound() {
   const { darkMode } = useTheme();
  return (
     <div className={darkMode ? "app dark" : ""}>
    <div className="page-container">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>The page you are looking for doesn't exist.</p>

      <Link to="/">
        <button>Go to Dashboard</button>
      </Link>
    </div></div>
  );
}

export default NotFound;