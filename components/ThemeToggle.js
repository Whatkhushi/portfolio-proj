"use client";

import { Moon, Sun } from "lucide-react";

export default function ThemeToggle({ className }) {
  const toggle = () => {
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch { /* storage can be blocked; the toggle still works */ }
  };
  return (
    <button type="button" className={className} onClick={toggle} aria-label="Switch between light and dark theme" title="Switch theme">
      <Moon className="theme-moon h-5 w-5" /><Sun className="theme-sun h-5 w-5" />
    </button>
  );
}
