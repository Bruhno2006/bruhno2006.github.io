import React, { useEffect, useState } from "react";
import { COLOUR_THEMES, ThemeContext } from "../hooks/useTheme";

export default function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    if (typeof window === "undefined") return "dark";
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme && COLOUR_THEMES.includes(savedTheme)) {
      return savedTheme;
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  const [crt, setCrt] = useState(
    () => localStorage.getItem("crt-display") || "off"
  );

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");

    COLOUR_THEMES.forEach((t) => {
      root.classList.remove(t);
      document.body.classList.remove(t);
    });

    root.classList.add(theme);
    document.body.classList.add(theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("data-crt", crt);
    localStorage.setItem("crt-display", crt);
  }, [crt]);

  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === "theme" && COLOUR_THEMES.includes(e.newValue)) {
        setThemeState(e.newValue);
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const setTheme = (newTheme) => {
    if (COLOUR_THEMES.includes(newTheme)) {
      setThemeState(newTheme);
    }
  };

  const toggleCrt = () => {
    setCrt((prev) => (prev === "on" ? "off" : "on"));
  };

  const cycleTheme = () => {
    setThemeState((prevTheme) => {
      const currentIndex = COLOUR_THEMES.indexOf(prevTheme);
      const nextIndex = (currentIndex + 1) % COLOUR_THEMES.length;
      return COLOUR_THEMES[nextIndex];
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, cycleTheme, themes: COLOUR_THEMES, crt, toggleCrt }}>
      {children}
    </ThemeContext.Provider>
  );
}