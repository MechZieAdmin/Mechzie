import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PiSun, PiMoon } from "react-icons/pi";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch — only render theme-aware UI after mount
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className="w-8 h-8 rounded-md border border-border" aria-hidden="true" />;
  }

  const isDark = theme === "dark";

  return (
    <button
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative w-8 h-8 rounded-md border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors duration-150"
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="sun"
            initial={{ transform: "rotate(-60deg) scale(0.94)", opacity: 0 }}
            animate={{ transform: "rotate(0deg) scale(1)", opacity: 1 }}
            exit={{ transform: "rotate(60deg) scale(0.94)", opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="absolute"
          >
            <PiSun size={16} />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={{ transform: "rotate(60deg) scale(0.94)", opacity: 0 }}
            animate={{ transform: "rotate(0deg) scale(1)", opacity: 1 }}
            exit={{ transform: "rotate(-60deg) scale(0.94)", opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="absolute"
          >
            <PiMoon size={16} />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
