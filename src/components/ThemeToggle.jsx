import { useTheme } from "../context/ThemeContext";

function ThemeToggle() {
  const { theme, toggleTheme } =
    useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="bg-blue-500 text-white px-4 py-2 rounded"
    >
      {theme === "light"
        ? "🌙 Dark Mode"
        : "☀ Light Mode"}
    </button>
  );
}

export default ThemeToggle;