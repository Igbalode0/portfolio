"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "framer-motion";

/**
 * A minimal trailing dot + expanding ring. Pointer-fine only (never on touch),
 * and it grows / labels itself when hovering interactive or [data-cursor]
 * elements. Purely decorative, so it's aria-hidden.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 260, damping: 28, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 260, damping: 28, mass: 0.5 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);

    function move(e: MouseEvent) {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);

      const el = (e.target as HTMLElement)?.closest(
        "a, button, [data-cursor]"
      ) as HTMLElement | null;
      setHovering(!!el);
      setLabel(el?.getAttribute("data-cursor") ?? null);
    }
    function leave() {
      setVisible(false);
    }

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[70] hidden md:block">
      {/* Precise dot */}
      <motion.div
        className="absolute -ml-1 -mt-1 h-2 w-2 rounded-full bg-accent mix-blend-difference"
        style={{ x, y, opacity: visible ? 1 : 0 }}
      />
      {/* Trailing ring */}
      <motion.div
        className="absolute flex items-center justify-center rounded-full border border-accent/70 mix-blend-difference"
        style={{
          x: ringX,
          y: ringY,
          opacity: visible ? 1 : 0,
        }}
        animate={{
          width: hovering ? 64 : 34,
          height: hovering ? 64 : 34,
          marginLeft: hovering ? -32 : -17,
          marginTop: hovering ? -32 : -17,
        }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
      >
        <AnimatePresence>
          {label && (
            <motion.span
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="font-satoshi text-[10px] font-medium uppercase tracking-widest text-accent"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
