"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { useRef, MouseEvent, ReactNode } from "react";

type MagneticButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "outline" | "ghost";
  className?: string;
  ariaLabel?: string;
  /** Pull strength — higher = more travel toward the cursor. */
  strength?: number;
};

const variants: Record<NonNullable<MagneticButtonProps["variant"]>, string> = {
  solid:
    "bg-ink text-bg hover:bg-accent hover:text-ink",
  outline:
    "border border-line/20 text-ink hover:border-accent hover:text-accent",
  ghost: "text-ink hover:text-accent",
};

/**
 * A button/link that subtly leans toward the cursor — the classic premium
 * micro-interaction. Falls back to a static element when motion is reduced.
 */
export default function MagneticButton({
  children,
  href,
  onClick,
  variant = "solid",
  className = "",
  ariaLabel,
  strength = 0.4,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  function handleMove(e: MouseEvent) {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  const base =
    "group relative inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 font-satoshi text-sm font-medium tracking-wide transition-colors duration-500 ease-editorial will-change-transform";

  const content = (
    <>
      <span className="relative z-10 flex items-center gap-2.5">{children}</span>
    </>
  );

  const sharedProps = {
    ref,
    onMouseMove: handleMove,
    onMouseLeave: reset,
    onClick,
    style: { x: sx, y: sy },
    className: `${base} ${variants[variant]} ${className}`,
    "aria-label": ariaLabel,
  } as const;

  if (href) {
    const external = href.startsWith("http");
    return (
      <motion.a
        {...sharedProps}
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button type="button" {...sharedProps}>
      {content}
    </motion.button>
  );
}
