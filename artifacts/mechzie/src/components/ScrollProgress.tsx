import { motion, useReducedMotionConfig, useScroll, useTransform } from "framer-motion";

export function ScrollProgress() {
  const reduceMotion = useReducedMotionConfig();
  const { scrollYProgress } = useScroll();
  const transform = useTransform(scrollYProgress, (progress) => `scaleX(${progress})`);

  if (reduceMotion) return null;

  return (
    <div
      data-testid="scroll-progress"
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-0.5"
    >
      <motion.div
        className="h-full origin-left bg-primary"
        style={{ transform }}
      />
    </div>
  );
}
