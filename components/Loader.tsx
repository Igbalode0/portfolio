"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/motion";

/**
 * Branded preloader. Counts 0 → 100 while the page settles, draws the "EG"
 * monogram, then lifts away as two panels to reveal the site.
 * Calls onComplete so the hero can begin its own entrance.
 */
export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) {
      setCount(100);
      setDone(true);
      const t = setTimeout(onComplete, 200);
      return () => clearTimeout(t);
    }

    let raf = 0;
    const start = performance.now();
    const DURATION = 1700;

    function tick(now: number) {
      const p = Math.min((now - start) / DURATION, 1);
      // ease-out for a "settling" count
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setDone(true), 250);
      }
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce, onComplete]);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          {/* Monogram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="relative"
          >
            <svg
              width="120"
              height="120"
              viewBox="0 0 120 120"
              className="overflow-visible"
            >
              <motion.circle
                cx="60"
                cy="60"
                r="56"
                fill="none"
                stroke="#C6A87D"
                strokeWidth="1"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.5 }}
                transition={{ duration: 1.6, ease: EASE }}
              />
              <text
                x="50%"
                y="50%"
                dominantBaseline="central"
                textAnchor="middle"
                className="fill-ink font-display"
                style={{ fontSize: 44, fontWeight: 600, letterSpacing: "0.04em" }}
              >
                EG
              </text>
            </svg>
          </motion.div>

          {/* Counter */}
          <div className="mt-8 flex w-[min(70vw,420px)] items-center justify-between font-satoshi text-xs uppercase tracking-ultra text-muted">
            <span>Emmanuel Gesa</span>
            <span className="tabular-nums text-ink">{count}</span>
          </div>

          {/* Progress rule */}
          <div className="mt-3 h-px w-[min(70vw,420px)] overflow-hidden bg-line/15">
            <motion.div
              className="h-full bg-accent"
              style={{ width: `${count}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
