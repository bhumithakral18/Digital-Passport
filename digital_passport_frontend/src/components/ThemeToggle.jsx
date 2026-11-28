import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const dark = theme === "dark";
  return <button className="theme-toggle" type="button" onClick={toggleTheme}
    aria-label={`Switch to ${dark ? "light" : "dark"} theme`}>
    {dark ? <Sun size={17}/> : <Moon size={17}/>}
    <span>{dark ? "Light mode" : "Dark mode"}</span>
  </button>;
}
