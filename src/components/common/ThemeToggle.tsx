"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/common/ThemeProvider";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        mounted && theme === "dark"
          ? "Switch to light mode"
          : "Switch to dark mode"
      }
      title={
        mounted && theme === "dark"
          ? "Switch to light mode"
          : "Switch to dark mode"
      }
      className={cn(
        "inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#EAEAEA] bg-white text-[#171717] transition-colors hover:border-[#FFC928] hover:bg-[#FFF7D9] dark:border-[#2A2A2A] dark:bg-[#1A1A1A] dark:text-[#F5F5F4] dark:hover:border-[#FFC928] dark:hover:bg-[#262626]",
        className
      )}
    >
      {mounted && theme === "dark" ? (
        <Sun className="h-4 w-4 text-[#FFC928]" />
      ) : (
        <Moon className="h-4 w-4" />
      )}
    </button>
  );
}
