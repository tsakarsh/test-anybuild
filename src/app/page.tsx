"use client";

import { useTheme } from "./context/ThemeContext";

export default function Home() {
  const { theme, toggleTheme } = useTheme();

  const isDark = theme === "dark";

  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        fontFamily: "sans-serif",
        backgroundColor: isDark ? "#1a1a1a" : "#ffffff",
        color: isDark ? "#ffffff" : "#000000",
        transition: "background-color 0.2s, color 0.2s",
      }}
    >
      <h1>Hello, World!</h1>
      <button
        onClick={toggleTheme}
        aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
        style={{
          marginTop: "1rem",
          padding: "0.5rem 1.25rem",
          cursor: "pointer",
          backgroundColor: isDark ? "#ffffff" : "#1a1a1a",
          color: isDark ? "#1a1a1a" : "#ffffff",
          border: "none",
          borderRadius: "4px",
          fontSize: "1rem",
        }}
      >
        {isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      </button>
    </main>
  );
}
