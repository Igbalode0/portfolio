import type { Variants, Transition } from "framer-motion";

/** Shared editorial easing — the "expensive" decelerating curve. */
export const EASE: number[] = [0.22, 1, 0.36, 1];
export const EASE_EXPO: number[] = [0.16, 1, 0.3, 1];

export const baseTransition: Transition = {
  duration: 0.9,
  ease: EASE,
};

/** Fade + rise, used by most blocks as they enter the viewport. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: baseTransition,
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 1, ease: EASE } },
};

/** Container that staggers its children — drives list/grid entrances. */
export const stagger = (staggerChildren = 0.09, delayChildren = 0): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren, delayChildren },
  },
});

/** Single line for line-by-line text reveals (paired with an overflow mask). */
export const lineReveal: Variants = {
  hidden: { y: "110%" },
  show: {
    y: "0%",
    transition: { duration: 0.95, ease: EASE },
  },
};

/** Viewport config reused across sections so triggers feel consistent. */
export const inView = {
  once: true,
  amount: 0.25,
  margin: "0px 0px -10% 0px",
} as const;
