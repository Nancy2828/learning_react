import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import "./Header.css";
function Header() {
  const { theme, setTheme } = useContext(ThemeContext);
  return (
    <>
      <h1>Todo App</h1>

      <button
        onClick={() =>
          setTheme(theme === "light" ? "dark" : "light")
        }
      >
        Toggle Theme
      </button>
    </>
  );
}
export default Header;