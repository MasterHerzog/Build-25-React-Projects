import React from "react";
import useLocalStorage from "./useLocalStorage";
import "./theme.css";

export default function ThemeToggle() {
  const [theme, setTheme] = useLocalStorage("theme", "dark");

  function handleToggleTheme() {
    setTheme(theme === "dark" ? "light" : "dark");
  }

  return (
    <div className="theme-toggle" data-theme={theme}>
      <div className="theme-container">
        <p>Hello World!</p>
        <button onClick={handleToggleTheme} className="toggle-button">
          Toggle Theme
        </button>
      </div>
    </div>
  );
}
