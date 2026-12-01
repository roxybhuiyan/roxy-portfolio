"use client";

import { MoonStar, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const nextDark = window.localStorage.getItem("portfolio-theme") === "dark";
    document.documentElement.dataset.theme = nextDark ? "dark" : "light";
    setDark(nextDark);
  }, []);

  function toggleTheme() {
    const nextDark = !dark;
    const theme = nextDark ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
    setDark(nextDark);
  }

  return (
    <button className="theme-control" type="button" onClick={toggleTheme} aria-label="Dark theme" aria-pressed={dark}>
      {dark ? <Sun size={17} aria-hidden="true" /> : <MoonStar size={17} aria-hidden="true" />}
    </button>
  );
}
