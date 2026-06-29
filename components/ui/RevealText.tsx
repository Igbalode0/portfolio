"use client";

import { motion } from "framer-motion";
import { ElementType, useMemo } from "react";
import { lineReveal, EASE } from "@/lib/motion";

type RevealTextProps = {
  text: string;
  as?: ElementType;
  className?: string;
  /** Delay before the first line animates in. */
  delay?: number;
  /** Stagger between successive lines/words. */
  stagger?: number;
  /** Split granularity. Words gives a denser cascade; lines is calmer. */
  splitBy?: "words" | "lines";
  once?: boolean;
};

/**
 * Masked line/word reveal — each segment rises from behind an overflow clip.
 * This is the signature "editorial" entrance used for headings.
 */
export default function RevealText({
  text,
  as: Tag = "span",
  className = "",
  delay = 0,
  stagger = 0.08,
  splitBy = "words",
  once = true,
}: RevealTextProps) {
  const segments = useMemo(
    () => (splitBy === "words" ? text.split(" ") : text.split("\n")),
    [text, splitBy]
  );

  const MotionTag = motion(Tag as ElementType);
  // Word masks stay inline so the heading wraps naturally; line masks stack.
  const maskClass =
    splitBy === "words"
      ? "inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em]"
      : "block overflow-hidden pb-[0.14em] -mb-[0.14em]";

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount: 0.6 }}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
      aria-label={text}
    >
      {segments.map((seg, i) => (
        <span key={i} className={maskClass}>
          <motion.span
            className="inline-block will-change-transform"
            variants={lineReveal}
            transition={{ duration: 0.95, ease: EASE }}
          >
            {seg}
            {splitBy === "words" && i < segments.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
