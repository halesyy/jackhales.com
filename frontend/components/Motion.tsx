import { motion, useAnimationControls, useInView, type Variants } from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";

type motionProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  viewportAmount?: "some" | "all" | number;
};

const ease = [0.22, 1, 0.36, 1] as const;

// Content is visible in the server HTML, so a slow phone or a script that
// fails still shows the page. Things on screen at first paint fade in with a
// CSS animation (`reveal-in`, no script needed). Once scripts run, anything
// still below the fold is hidden (off screen, so nobody sees it go) and fades
// in when it scrolls into view. Reduce motion skips both.
function useScrollReveal(ref: RefObject<HTMLDivElement | null>, amount: motionProps["viewportAmount"]) {
  const controls = useAnimationControls();
  const inView = useInView(ref, { once: true, amount });
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    for (const node of [el, ...el.querySelectorAll<HTMLElement>(".reveal-in")]) node.style.animation = "none";
    setArmed(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { controls, armed, inView };
}

export function Reveal({ children, className, delay = 0, viewportAmount = 0.12 }: motionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { controls, armed, inView } = useScrollReveal(ref, viewportAmount);

  useEffect(() => {
    if (!armed) return;
    if (inView) controls.start({ opacity: 1, y: 0, transition: { duration: 0.55, delay, ease } });
    else controls.set({ opacity: 0, y: 20 });
  }, [armed, inView, controls, delay]);

  return (
    <motion.div
      ref={ref}
      className={className ? `${className} reveal-in` : "reveal-in"}
      style={delay ? ({ "--reveal-delay": `${delay}s` } as CSSProperties) : undefined}
      initial={false}
      animate={controls}
    >
      {children}
    </motion.div>
  );
}

const staggerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

export function Stagger({ children, className }: motionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { controls, armed, inView } = useScrollReveal(ref, 0.08);

  useEffect(() => {
    if (!armed) return;
    if (inView) controls.start("visible");
    else controls.set("hidden");
  }, [armed, inView, controls]);

  return (
    <motion.div ref={ref} className={className} variants={staggerVariants} initial={false} animate={controls}>
      {children}
    </motion.div>
  );
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.48, ease } },
};

export function StaggerItem({ children, className }: motionProps) {
  return (
    <motion.div className={className ? `${className} reveal-in` : "reveal-in"} variants={itemVariants}>
      {children}
    </motion.div>
  );
}

export const MotionLink = motion.a;
export const MotionDiv = motion.div;
