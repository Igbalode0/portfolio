"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { PROJECTS, type Project } from "@/lib/data";
import { fadeUp, inView, EASE } from "@/lib/motion";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Projects() {
  return (
    <section id="work" className="container-px py-section">
      <SectionHeading
        index="03"
        label="Selected Work"
        title="A few products I've designed and built."
        description="Each project starts with a business problem and ends with something people actually use."
      />

      <div className="mt-20 space-y-28 lg:space-y-40">
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.index} project={project} reversed={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, reversed }: { project: Project; reversed: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-12%"]);

  return (
    <motion.article
      ref={ref}
      initial="hidden"
      whileInView="show"
      viewport={inView}
      className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-14"
    >
      {/* Visual */}
      <motion.div
        variants={fadeUp}
        className={`relative lg:col-span-7 ${reversed ? "lg:order-2 lg:col-start-6" : ""}`}
      >
        <a
          href="#contact"
          data-cursor="View"
          className="relative block aspect-[16/11] overflow-hidden rounded-[1.5rem] border border-line/10 bg-surface shadow-soft transition-shadow duration-500 group-hover:shadow-lift"
        >
          {/* Stylised browser mock / abstract preview */}
          <motion.div style={{ y }} className="absolute inset-0 will-change-transform">
            <ProjectVisual project={project} />
          </motion.div>

          {/* Accent wash on hover */}
          <div className="pointer-events-none absolute inset-0 bg-accent/0 transition-colors duration-500 group-hover:bg-accent/[0.06]" />

          {/* Index watermark */}
          <span className="pointer-events-none absolute bottom-4 right-5 font-display text-6xl font-semibold text-ink/[0.07]">
            {project.index}
          </span>
        </a>
      </motion.div>

      {/* Content */}
      <div className={`lg:col-span-5 ${reversed ? "lg:order-1 lg:col-start-1" : ""}`}>
        <motion.div variants={fadeUp} className="flex items-center gap-3">
          <span className="font-satoshi text-xs font-medium tabular-nums text-accent">
            {project.index}
          </span>
          <span className="h-px w-6 bg-line/25" />
          <span className="font-satoshi text-xs font-medium uppercase tracking-widest text-muted">
            {project.category}
          </span>
          <span className="ml-auto font-satoshi text-xs text-faint">{project.year}</span>
        </motion.div>

        <motion.h3
          variants={fadeUp}
          className="mt-4 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl"
        >
          {project.title}
        </motion.h3>

        <motion.p
          variants={fadeUp}
          className="mt-4 max-w-md text-pretty text-base leading-relaxed text-muted"
        >
          {project.summary}
        </motion.p>

        {/* Feature chips */}
        <motion.ul variants={fadeUp} className="mt-6 flex flex-wrap gap-2">
          {project.features.map((f) => (
            <li
              key={f}
              className="rounded-full border border-line/12 px-3.5 py-1.5 font-satoshi text-xs text-muted transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              {f}
            </li>
          ))}
        </motion.ul>
      </div>
    </motion.article>
  );
}

/**
 * A lightweight, on-brand abstract "preview" rendered in CSS/SVG instead of a
 * heavy screenshot — keeps the page fast while still feeling designed.
 */
function ProjectVisual({ project }: { project: Project }) {
  return (
    <div className="relative h-full w-full bg-gradient-to-br from-surface to-bg">
      {/* faux top bar */}
      <div className="flex items-center gap-1.5 border-b border-line/10 px-5 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-line/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-line/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-line/15" />
        <span className="ml-3 h-4 flex-1 max-w-[180px] rounded-full bg-line/[0.07]" />
      </div>

      <div className="grid grid-cols-12 gap-3 p-5">
        {project.tags.map((tag, i) => (
          <div
            key={tag}
            className="col-span-4 rounded-lg border border-line/10 bg-surface/60 p-3"
            style={{ gridColumn: i === 0 ? "span 12" : "span 4" }}
          >
            <span className="font-satoshi text-[10px] uppercase tracking-widest text-faint">
              {tag}
            </span>
            <div className="mt-2 space-y-1.5">
              <span className="block h-1.5 w-full rounded-full bg-line/10" />
              <span className="block h-1.5 w-2/3 rounded-full bg-line/10" />
            </div>
          </div>
        ))}
        <div className="col-span-12 mt-1 flex items-center justify-between rounded-lg bg-accent/10 px-4 py-3">
          <span className="font-display text-sm font-semibold text-ink">
            {project.title}
          </span>
          <span className="rounded-full bg-accent px-3 py-1 font-satoshi text-[10px] font-medium uppercase tracking-widest text-ink">
            Live
          </span>
        </div>
      </div>
    </div>
  );
}
