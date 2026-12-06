import { useEffect, useState } from "react";
import { motion, useReducedMotionConfig } from "framer-motion";
import { Logo } from "@/components/Logo";

const STORAGE_KEY = "mechzie_loader_seen";

export function LoadingScreen() {
  const reduceMotion = useReducedMotionConfig();
  // Show the intro only on the first visit in this browser; never block returning
  // users or mobile visitors who just need the product.
  const [visible, setVisible] = useState<boolean>(() => {
    try {
      // Never block mobile or reduced-motion visitors.
      if (reduceMotion || window.innerWidth < 768) return false;
      return !window.localStorage.getItem(STORAGE_KEY);
    } catch {
      return false; // storage unavailable (private mode etc.) -> skip the loader
    }
  });
  const [fading, setFading] = useState(false);

  function dismiss() {
    setFading(true);
    setTimeout(() => setVisible(false), reduceMotion ? 200 : 400);
  }

  useEffect(() => {
    if (!visible || reduceMotion) return;

    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* non-fatal */
    }

    // Max display time: 1.2 s (down from 1.8 s) — emergency users can't wait
    const fadeTimer = setTimeout(() => setFading(true), 900);
    const hideTimer = setTimeout(() => setVisible(false), 1300);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, [reduceMotion, visible]);

  if (!visible || reduceMotion) return null;

  return (
    <div
      role="presentation"
      aria-hidden="true"
      onClick={dismiss}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background cursor-pointer select-none"
      style={{
        opacity: fading ? 0 : 1,
        transition: `opacity ${reduceMotion ? 0.2 : 0.4}s var(--ease-out)`,
        pointerEvents: fading ? "none" : "all",
      }}
    >
      <div className="flex flex-col items-center">
        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { transform: "scale(0.94)", opacity: 0 }}
          animate={reduceMotion ? { opacity: 1 } : { transform: "scale(1)", opacity: 1 }}
          transition={{ duration: reduceMotion ? 0.2 : 0.45, ease: [0.23, 1, 0.32, 1] }}
          className="mb-6 text-primary"
        >
          <Logo size={100} animate={!reduceMotion} />
        </motion.div>
        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { transform: "translateY(20px)", opacity: 0 }}
          animate={reduceMotion ? { opacity: 1 } : { transform: "translateY(0px)", opacity: 1 }}
          transition={{ delay: reduceMotion ? 0 : 0.12, duration: reduceMotion ? 0.2 : 0.45, ease: [0.23, 1, 0.32, 1] }}
          className="text-5xl font-bold tracking-wide text-foreground"
          style={{ fontFamily: "var(--app-font-display)", letterSpacing: "0.04em" }}
        >
          Mech<span className="text-primary">Zie</span>
        </motion.div>
      </div>
    </div>
  );
}
