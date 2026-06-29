"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { SERVICES } from "@/lib/data";
import { inView, EASE } from "@/lib/motion";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Services() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="services" className="container-px py-section">
      <SectionHeading
        index="04"
        label="Services"
        title="What I do for clients and teams."
      />

      <div className="mt-14 border-t border-line/10">
        {SERVICES.map((service, i) => (
          <motion.div
            key={service.index}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inView}
            transition={{ duration: 0.7, ease: EASE, delay: i * 0.06 }}
            onMouseEnter={() => setHovered(service.index)}
            onMouseLeave={() => setHovered(null)}
            className="group relative grid grid-cols-12 items-center gap-4 border-b border-line/10 py-7 sm:py-9"
          >
            {/* Hover fill that sweeps in from the left */}
            <span
              className={`pointer-events-none absolute inset-0 origin-left bg-accent/[0.05] transition-transform duration-500 ease-editorial ${
                hovered === service.index ? "scale-x-100" : "scale-x-0"
              }`}
            />

            <span className="relative z-10 col-span-2 font-satoshi text-sm tabular-nums text-faint sm:col-span-1">
              {service.index}
            </span>

            <h3 className="relative z-10 col-span-10 font-display text-2xl font-semibold text-ink transition-transform duration-500 ease-editorial group-hover:translate-x-2 sm:col-span-4 sm:text-3xl">
              {service.title}
            </h3>

            <p className="relative z-10 col-span-12 col-start-3 text-pretty text-sm leading-relaxed text-muted sm:col-span-6 sm:col-start-6">
              {service.description}
            </p>

            <span
              className={`relative z-10 col-span-1 hidden justify-self-end text-accent transition-all duration-500 ease-editorial sm:flex ${
                hovered === service.index
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-2 opacity-0"
              }`}
            >
              <svg width="20" height="20" viewBox="0 0 16 16" fill="none">
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
