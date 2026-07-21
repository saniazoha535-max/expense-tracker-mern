import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

function ThemeProvider({ children }) {
  // ---------------- DARK MODE ----------------
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("darkMode");
    return savedTheme ? JSON.parse(savedTheme) : false;
  });

  // ---------------- ACCENT COLOR ----------------
  const [accentColor, setAccentColor] = useState(() => {
    return localStorage.getItem("accentColor") || "#4f46e5";
  });

  // Save Dark Mode
  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  // Save Accent Color
  useEffect(() => {
    localStorage.setItem("accentColor", accentColor);
  }, [accentColor]);

  // Apply Accent Color Globally
  useEffect(() => {
    document.documentElement.style.setProperty(
      "--accent-color",
      accentColor
    );
  }, [accentColor]);

  // Toggle Dark Mode
  function toggleDarkMode() {
    setDarkMode((prev) => !prev);
  }

  return (
    <ThemeContext.Provider
      value={{
        darkMode,
        toggleDarkMode,
        accentColor,
        setAccentColor,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

function useTheme() {
  return useContext(ThemeContext);
}

export { ThemeProvider, useTheme };