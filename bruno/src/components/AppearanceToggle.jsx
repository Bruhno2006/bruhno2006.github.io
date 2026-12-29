import { Moon, Cloud, Sun, Tv, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import "../style/AppearanceToggle.css"
import { useTheme } from "./hooks/useTheme";

export default function AppearanceToggle() {
  const { theme, setTheme, crt, toggleCrt } = useTheme();

  return (
    <div className="toggle-container">
      <div className={`toggle-${theme}`}>
        <div className={`light-mode ${theme === "light" ? 'light-active' : ''}`} onClick={() => setTheme("light")} aria-label="Light Mode Toggle" title={"Enable Light Mode"}>
          <Sun />
        </div>
        <div className={`cloudy-mode ${theme === "cloudy" ? 'cloudy-active' : ''}`} onClick={() => setTheme("cloudy")} aria-label="Cloudy Mode Toggle" title={"Enable Cloudy Mode"}>
          <Cloud />
        </div>
        <div className={`dark-mode ${theme === "dark" ? 'dark-active' : ''}`} onClick={() => setTheme("dark")} aria-label="Dark Mode Toggle" title={"Enable Dark Mode"}>
          <Moon />
        </div>
        <div className={`crt-display-toggle ${crt === "on" ? "crt-active" : ""}`} onClick={toggleCrt} aria-label="CRT Display Toggle" title={crt === "on" ? "Disable CRT Effect" : "Enable CRT Effect"}>
          <div className="overlay-icons">
            <Tv />
            {crt !== "off" && <X size={24} color="red" />}
          </div>
        </div>
      </div>
    </div>
  );
}