"use client";

import { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
} from "framer-motion";
import { NAV, SITE } from "@/lib/data";
import { EASE } from "@/lib/motion";
import ThemeToggle from "./ui/ThemeToggle";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("hero");
  const [open, setOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: highlight the section currently in view.
  useEffect(() => {
    const ids = ["hero", ...NAV.map((n) => n.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={`transition-all duration-500 ease-editorial ${
            scrolled
              ? "border-b border-line/10 bg-bg/70 backdrop-blur-xl"
              : "border-b border-transparent bg-transparent"
          }`}
        >
          <nav className="container-px flex h-[72px] items-center justify-between">
            {/* Monogram / wordmark */}
            <a
              href="#hero"
              className="group flex items-center gap-3"
              aria-label="Back to top"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full border border-line/20 font-display text-sm font-semibold transition-colors duration-500 group-hover:border-accent group-hover:text-accent">
                EG
              </span>
              <span className="hidden font-satoshi text-sm font-medium tracking-wide sm:block">
                {SITE.shortName}
              </span>
            </a>

            {/* Desktop links */}
            <ul className="hidden items-center gap-8 md:flex">
              {NAV.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="group flex items-baseline gap-1.5 font-satoshi text-sm"
                  >
                    <span
                      className={`text-[10px] tabular-nums transition-colors ${
                        active === item.id ? "text-accent" : "text-faint"
                      }`}
                    >
                      {item.index}
                    </span>
                    <span
                      className={`link-underline transition-colors duration-300 ${
                        active === item.id ? "text-ink" : "text-muted hover:text-ink"
                      }`}
                    >
                      {item.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              {/* Mobile trigger */}
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                className="grid h-10 w-10 place-items-center rounded-full border border-line/15 md:hidden"
              >
                <span className="relative block h-3 w-5">
                  <span
                    className={`absolute left-0 top-0 h-px w-5 bg-ink transition-all duration-300 ${
                      open ? "top-1.5 rotate-45" : ""
                    }`}
                  />
                  <span
                    className={`absolute bottom-0 left-0 h-px w-5 bg-ink transition-all duration-300 ${
                      open ? "bottom-1.5 -rotate-45" : ""
                    }`}
                  />
                </span>
              </button>
            </div>
          </nav>
        </div>

        {/* Scroll progress rail */}
        <motion.div
          className="h-px origin-left bg-accent"
          style={{ scaleX: progress }}
        />
      </motion.header>

      {/* Mobile overlay menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-bg px-8 md:hidden"
          >
            <ul className="space-y-2">
              {NAV.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ delay: 0.08 * i + 0.1, ease: EASE, duration: 0.6 }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 border-b border-line/10 py-4"
                  >
                    <span className="font-satoshi text-xs text-accent">{item.index}</span>
                    <span className="font-display text-4xl font-medium text-ink">
                      {item.label}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <p className="mt-10 font-satoshi text-sm text-muted">
              {SITE.location} — {SITE.availability}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
