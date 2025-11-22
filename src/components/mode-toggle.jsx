import { useEffect, useState } from "react";
import { SunIcon, MoonIcon } from "lucide-react";

export const ModeToggle = () => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved;

    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    return prefersDark ? "dark" : "light";
  });

  useEffect(() => {
    const root = document.documentElement;

    if(theme === "dark") {
      root.classList.add("dark");
    } 
    
    else {
      root.classList.remove("dark");
    }

    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme(prev => (prev === "light" ? "dark" : "light"));

  return (
    <button 
      onClick={toggleTheme} 
      className="p-2 bg-neutral-100 dark:bg-neutral-800 rounded-lg transition-colors cursor-pointer"
    >
      {theme === "light" ? (
        <SunIcon className="w-5 h-5 text-yellow-500" />
      ) : (
        <MoonIcon className="w-5 h-5 text-blue-300" />
      )}
    </button>
  );
};
