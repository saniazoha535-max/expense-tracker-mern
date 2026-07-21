import "../styles/Settings.css";
import { useTheme } from "../context/ThemeContext";

function Settings() {
  const {
    darkMode,
    accentColor,
    setAccentColor,
  } = useTheme();

  const colors = [
    "#4f46e5", // Indigo
    "#10b981", // Green
    "#f59e0b", // Orange
    "#ef4444", // Red
    "#8b5cf6", // Purple
    "#06b6d4", // Cyan
  ];

  return (
  <div className={darkMode ? "app dark" : "app"}>
    <div className="settings-page">

      <h1 className="settings-title">
        ⚙️ Settings
      </h1>

      <div className="settings-card">
        <button>Change Password</button>

        <button>Enable Notifications</button>

        <button>Delete Account</button>

        <hr />

        <h3>🎨 Choose Accent Color</h3>

        <div className="theme-picker">
          {colors.map((color) => (
            <button
              key={color}
              onClick={() => setAccentColor(color)}
              style={{
                backgroundColor: color,
                border:
                  accentColor === color
                    ? "3px solid black"
                    : "2px solid white",
              }}
            />
          ))}
        </div>
      </div>

    </div>
  </div>
);
  
}

export default Settings;