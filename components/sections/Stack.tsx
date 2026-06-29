"use client";

import { motion } from "framer-motion";
import { TOOLS } from "@/lib/data";
import { fadeUp, stagger, inView } from "@/lib/motion";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Stack() {
  // Duplicate the list so the marquee loops seamlessly (-50% translate).
  const marquee = [...TOOLS, ...TOOLS];

  return (
    <section id="stack" className="py-section">
      <div className="container-px">
        <SectionHeading
          index="05"
          label="Tools & Technologies"
          title="The kit I build with."
        />
      </div>

      {/* Edge-to-edge marquee */}
      <div className="relative mt-14 overflow-hidden border-y border-line/10 py-6">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-bg to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-bg to-transparent" />
        <div className="flex w-max animate-marquee items-center gap-12 will-change-transform">
          {marquee.map((tool, i) => (
            <span
              key={`${tool.name}-${i}`}
              className="flex items-center gap-3 whitespace-nowrap font-display text-2xl font-medium text-ink/80 sm:text-3xl"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {tool.name}
            </span>
          ))}
        </div>
      </div>

      {/* Detailed grid */}
      <div className="container-px">
        <motion.ul
          variants={stagger(0.06)}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line/10 bg-line/10 sm:grid-cols-3"
        >
          {TOOLS.map((tool) => (
            <motion.li
              key={tool.name}
              variants={fadeUp}
              className="group flex items-center justify-between bg-bg p-5 transition-colors duration-500 hover:bg-surface sm:p-6"
            >
              <span className="font-satoshi text-base font-medium text-ink">
                {tool.name}
              </span>
              <span className="font-satoshi text-[10px] uppercase tracking-widest text-faint transition-colors duration-300 group-hover:text-accent">
                {tool.kind}
              </span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
