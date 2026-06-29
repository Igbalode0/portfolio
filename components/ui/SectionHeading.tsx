"use client";

import { motion } from "framer-motion";
import { fadeUp, inView } from "@/lib/motion";
import RevealText from "./RevealText";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

/**
 * Numbered editorial section header: "03 — Selected Work" + a large title.
 * The thin rule animates its scaleX as the header enters.
 */
export default function SectionHeading({
  index,
  label,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  return (
    <div className={isCenter ? "text-center" : ""}>
      <motion.div
        className={`flex items-center gap-4 ${isCenter ? "justify-center" : ""}`}
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={inView}
      >
        <span className="eyebrow">
          <span className="text-accent">{index}</span>
          <span className="h-px w-8 bg-line/25" />
          {label}
        </span>
      </motion.div>

      <RevealText
        as="h2"
        text={title}
        splitBy="words"
        className="mt-5 max-w-[16ch] text-display-md text-balance text-ink"
      />

      {description && (
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          transition={{ delay: 0.15 }}
          className={`mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted ${
            isCenter ? "mx-auto" : ""
          }`}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
