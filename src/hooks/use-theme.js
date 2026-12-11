import { useCallback, useEffect, useState } from "react";

// index.html sets data-theme before first paint (saved choice, else the OS setting).
const initial = () => document.documentElement.dataset.theme || "light";

export default function useTheme() {
  const [theme, setTheme] = useState(initial);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => {
      const next = t === "dark" ? "light" : "dark";
      try { localStorage.setItem("theme", next); } catch {}
      return next;
    });
  }, []);

  return [theme, toggleTheme];
}
