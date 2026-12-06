/**
 * ReactBits-style animation primitives for MechZie.
 * SpotlightCard — radial glow that follows a fine-pointer cursor
 * TiltCard — subtle 3D perspective tilt on hover
 * FadeSlideIn — one-time viewport entrance
 * StaggeredGrid — coordinated child entrances
 * PageReveal — restrained route entrance for content-focused pages
 */

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotionConfig,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { cn } from "@/lib/utils";

const MOTION_EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

function useFinePointer() {
  const [finePointer, setFinePointer] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches,
  );

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = (event: MediaQueryListEvent) => setFinePointer(event.matches);
    setFinePointer(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return finePointer;
}

/* ── SpotlightCard ──────────────────────────────────────────── */
interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
}

export function SpotlightCard({
  children,
  className,
  spotlightColor = "hsl(26 88% 52% / 0.12)",
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotionConfig();
  const finePointer = useFinePointer();
  const interactive = !reduceMotion && finePointer;

  const handleMouseMove = useCallback((event: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card || !interactive) return;

    const rect = card.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty("--mouse-x", `${x}%`);
    card.style.setProperty("--mouse-y", `${y}%`);
    card.style.setProperty(
      "--spotlight-gradient",
      `radial-gradient(280px circle at ${x}% ${y}%, ${spotlightColor}, transparent 65%)`,
    );
  }, [interactive, spotlightColor]);

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty("--spotlight-gradient", "none");
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={interactive ? handleMouseMove : undefined}
      onMouseLeave={handleMouseLeave}
      className={cn("spotlight-card", className)}
      style={{ "--spotlight-gradient": "none" } as React.CSSProperties}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        style={{
          background: "var(--spotlight-gradient, none)",
          zIndex: 0,
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/* ── TiltCard ───────────────────────────────────────────────── */
interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

export function TiltCard({ children, className, maxTilt = 8 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotionConfig();
  const finePointer = useFinePointer();
  const [hovered, setHovered] = useState(false);
  const interactive = !reduceMotion && finePointer;

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { type: "spring" as const, duration: 0.5, bounce: 0.2 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [maxTilt, -maxTilt]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-maxTilt, maxTilt]), springConfig);
  const scale = useSpring(1, springConfig);
  const transform = useTransform(
    [rotateX, rotateY, scale],
    ([rx, ry, currentScale]: number[]) =>
      `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${currentScale})`,
  );

  const handleMouseMove = useCallback((event: React.MouseEvent<HTMLDivElement>) => {
    const element = ref.current;
    if (!element || !interactive) return;

    const rect = element.getBoundingClientRect();
    x.set((event.clientX - rect.left) / rect.width - 0.5);
    y.set((event.clientY - rect.top) / rect.height - 0.5);
  }, [interactive, x, y]);

  const handleMouseLeave = useCallback(() => {
    setHovered(false);
    x.set(0);
    y.set(0);
    scale.set(1);
  }, [x, y, scale]);

  const handleMouseEnter = useCallback(() => {
    if (!interactive) return;
    setHovered(true);
    scale.set(1.015);
  }, [interactive, scale]);

  return (
    <motion.div
      ref={ref}
      style={!interactive ? { transform: "none" } : {
        transform,
        transformStyle: "preserve-3d",
        transformOrigin: "center",
      }}
      onMouseMove={interactive ? handleMouseMove : undefined}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={interactive ? handleMouseEnter : undefined}
      className={cn("cursor-default", interactive && hovered && "will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}

/* ── FadeSlideIn ────────────────────────────────────────────── */
interface FadeSlideInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right";
  once?: boolean;
}

export function FadeSlideIn({
  children,
  className,
  delay = 0,
  direction = "up",
  once = true,
}: FadeSlideInProps) {
  const reduceMotion = useReducedMotionConfig();
  const initialTransform = direction === "up"
    ? "translateY(28px)"
    : direction === "left"
      ? "translateX(-28px)"
      : "translateX(28px)";

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, transform: initialTransform }}
      whileInView={reduceMotion
        ? { opacity: 1 }
        : { opacity: 1, transform: "translateX(0px) translateY(0px)" }}
      viewport={{ once, margin: "-60px" }}
      transition={{
        duration: reduceMotion ? 0.2 : 0.55,
        ease: MOTION_EASE,
        delay: reduceMotion ? 0 : delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── StaggeredGrid ──────────────────────────────────────────── */
interface StaggeredGridProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
}

export function StaggeredGrid({ children, className, stagger = 0.07 }: StaggeredGridProps) {
  const reduceMotion = useReducedMotionConfig();

  return (
    <motion.div
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: reduceMotion ? { duration: 0.2 } : { staggerChildren: stagger },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export const staggerItem: Variants = {
  hidden: { transform: "translateY(22px)", opacity: 0 },
  visible: {
    transform: "translateY(0px)",
    opacity: 1,
    transition: { duration: 0.5, ease: MOTION_EASE },
  },
};

/* ── PageReveal ─────────────────────────────────────────────── */
interface PageRevealProps {
  children: ReactNode;
  className?: string;
}

export function PageReveal({ children, className }: PageRevealProps) {
  const reduceMotion = useReducedMotionConfig();

  return (
    <motion.div
      data-testid="page-reveal"
      initial={reduceMotion ? false : { opacity: 0, transform: "translateY(16px)" }}
      animate={reduceMotion
        ? { opacity: 1 }
        : { opacity: 1, transform: "translateY(0px)" }}
      transition={{ duration: reduceMotion ? 0.2 : 0.25, ease: MOTION_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
