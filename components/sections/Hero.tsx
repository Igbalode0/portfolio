"use client";

import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useRef } from "react";
import { SITE } from "@/lib/data";
import { EASE } from "@/lib/motion";
import RevealText from "@/components/ui/RevealText";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Hero({ start }: { start: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // Parallax: tie several layers to the hero's scroll progress.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "32%"]);
  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "14%"]);
  const fgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-12%"]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-24"
    >
      {/* Oversized background wordmark — split EMMANUEL / GESA */}
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 z-0 flex flex-col items-center justify-center"
        aria-hidden
      >
        <motion.span
          initial={{ opacity: 0 }}
          animate={start ? { opacity: 1 } : {}}
          transition={{ duration: 1.4, ease: EASE, delay: 0.1 }}
          className="select-none whitespace-nowrap font-display text-display-xl font-semibold leading-none text-ink/[0.05] dark:text-ink/[0.06]"
        >
          EMMANUEL
        </motion.span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={start ? { opacity: 1 } : {}}
          transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}
          className="-mt-[2vw] select-none whitespace-nowrap font-display text-display-xl font-semibold leading-none text-transparent [-webkit-text-stroke:1px_rgb(var(--ink)/0.10)]"
        >
          GESA
        </motion.span>
      </motion.div>

      {/* Center portrait with grayscale → color hover */}
      <motion.div
        style={{ y: portraitY, opacity: fade }}
        className="relative z-10 mx-auto flex w-full max-w-container flex-col items-center px-6"
      >
        <motion.div
          initial={{ opacity: 0, scale: 1.06, y: 30 }}
          animate={start ? { opacity: 1, scale: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: EASE, delay: 0.3 }}
          className="group relative"
          data-cursor="Hi"
        >
          <div className="relative h-[300px] w-[230px] overflow-hidden rounded-[1.75rem] border border-line/10 shadow-lift sm:h-[360px] sm:w-[280px]">
            <Image
              src="/me.jpg"
              alt={`Portrait of ${SITE.name}`}
              fill
              priority
              sizes="(max-width: 640px) 230px, 280px"
              className="object-cover object-top grayscale transition-all duration-700 ease-editorial group-hover:grayscale-0 group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/30 to-transparent" />
          </div>

          {/* Availability badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={start ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, ease: EASE, delay: 0.9 }}
            className="absolute -right-4 -top-4 flex items-center gap-2 rounded-full border border-line/10 bg-surface/90 px-4 py-2 shadow-soft backdrop-blur-md sm:-right-10"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="font-satoshi text-[11px] font-medium uppercase tracking-widest text-ink">
              Available
            </span>
          </motion.div>
        </motion.div>

        {/* Roles row */}
        <motion.div
          style={{ y: fgY }}
          initial={{ opacity: 0, y: 20 }}
          animate={start ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: EASE, delay: 0.6 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center"
        >
          {SITE.roles.map((role, i) => (
            <span key={role} className="flex items-center gap-3">
              <span className="font-satoshi text-xs font-medium uppercase tracking-widest text-muted sm:text-sm">
                {role}
              </span>
              {i < SITE.roles.length - 1 && (
                <span className="h-1 w-1 rounded-full bg-accent" />
              )}
            </span>
          ))}
        </motion.div>

        {/* Tagline */}
        <RevealText
          as="h1"
          text={SITE.tagline}
          splitBy="words"
          delay={0.7}
          stagger={0.04}
          className="mt-7 max-w-[22ch] text-center text-[clamp(1.5rem,3.1vw,2.4rem)] font-semibold leading-[1.1] text-balance text-ink"
        />

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={start ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE, delay: 1.1 }}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
        >
          <MagneticButton href="#work" variant="solid" ariaLabel="View projects">
            View Projects
            <Arrow />
          </MagneticButton>
          <MagneticButton href="#contact" variant="outline" ariaLabel="Collaborate">
            Let&apos;s Collaborate
            <Arrow />
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to about"
        style={{ opacity: fade }}
        initial={{ opacity: 0 }}
        animate={start ? { opacity: 1 } : {}}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-faint lg:flex"
      >
        <span className="font-satoshi text-[10px] uppercase tracking-ultra">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-line/15">
          <motion.span
            className="absolute inset-x-0 top-0 h-4 bg-accent"
            animate={{ y: ["-100%", "260%"] }}
            transition={{ duration: 1.8, ease: "easeInOut", repeat: Infinity }}
          />
        </span>
      </motion.a>
    </section>
  );
}

function Arrow() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      className="transition-transform duration-500 ease-editorial group-hover:translate-x-1"
    >
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
