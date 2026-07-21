import "../styles/NavBar.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Navbar({
  darkMode,
  toggleDarkMode,
  handleLogout,
  user,
}) {
  const navigate = useNavigate();

  const [showMenu, setShowMenu] = useState(false);

  return (
    <nav className="navbar">
      <h1>Expense Tracker</h1>

      <div className="nav-right">
        <span>{darkMode ? "🌙" : "☀️"}</span>

        <label className="switch">
          <input
            type="checkbox"
            checked={darkMode}
            onChange={toggleDarkMode}
          />
          <span className="slider"></span>
        </label>

        <div className="profile-menu">
          <button
            className="profile-btn"
            onClick={() => setShowMenu(!showMenu)}
          >
            <span className="profile-avatar-small">
              {(user?.name || "U").charAt(0).toUpperCase()}
            </span>

            {user?.name || "User"} ▼
          </button>

          {showMenu && (
            <div className="dropdown">
              <button
                onClick={() => {
                  setShowMenu(false);
                  navigate("/profile");
                }}
              >
                👤 My Profile
              </button>

              <button
                onClick={() => {
                  setShowMenu(false);
                  navigate("/settings");
                }}
              >
                ⚙️ Settings
              </button>

              <button
                onClick={() => {
                  setShowMenu(false);
                  handleLogout();
                }}
              >
                🚪 Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;