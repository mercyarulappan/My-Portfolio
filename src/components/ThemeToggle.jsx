import { Moon, Sun } from 'lucide-react';
import React, { useEffect, useState } from 'react'
import { cn } from '../lib/utils';
const ThemeToggle = () => {
    const [isDarkMode, setIsDarkMode] = useState(false);
    useEffect(()=>{
        const storedTheme = localStorage.getItem("theme");
        if(storedTheme === "dark"){
            setIsDarkMode(true);
            document.documentElement.classList.add("dark");
        }
        else{
            setIsDarkMode(false);
            document.documentElement.classList.remove("dark");
        }
    },[])
    const toggleTheme = () =>{
        if(isDarkMode){
            localStorage.setItem("theme","light");
            document.documentElement.classList.remove("dark");
            setIsDarkMode(false);
        }
        else{
            localStorage.setItem("theme","dark");
            document.documentElement.classList.add("dark");
            setIsDarkMode(true);
        }
    }
  return (
    <button
      onClick={toggleTheme}
      className={cn(
        "fixed top-4 right-8 max-sm:right-25 max-xl:right-2 max-lg:top-7 max-xl:top-2.5 z-50 p-2 rounded-full transition-colors duration-300 cursor-pointer",
        "focus:outline-none",
      )}
    >
      {isDarkMode ? (
        <Sun className="h-6 w-6 text-yellow-200" />
      ) : (
        <Moon className="h-6 w-6 text-blue-900" />
      )}
    </button>
  );
}

export default ThemeToggle