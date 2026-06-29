"use client";

import { motion } from "framer-motion";
import { SITE } from "@/lib/data";
import { inView } from "@/lib/motion";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line/10">
      <div className="container-px py-12">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <a href="#hero" className="flex items-center gap-3 group" aria-label="Back to top">
            <span className="grid h-10 w-10 place-items-center rounded-full border border-line/20 font-display text-sm font-semibold transition-colors duration-500 group-hover:border-accent group-hover:text-accent">
              EG
            </span>
            <span className="font-satoshi text-sm text-muted">
              {SITE.location} — {SITE.availability}
            </span>
          </a>

          <ul className="flex items-center gap-6 font-satoshi text-sm">
            <li>
              <a href={SITE.socials.linkedin} target="_blank" rel="noopener noreferrer" className="link-underline text-muted hover:text-ink">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={SITE.socials.github} target="_blank" rel="noopener noreferrer" className="link-underline text-muted hover:text-ink">
                GitHub
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="link-underline text-muted hover:text-ink">
                Email
              </a>
            </li>
            <li>
              <a href={`tel:+234${SITE.phone.slice(1)}`} className="link-underline text-muted hover:text-ink">
                Phone
              </a>
            </li>
          </ul>
        </div>

        {/* Oversized signature wordmark */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={inView}
          transition={{ duration: 1 }}
          className="mt-12 select-none text-center font-display text-[16vw] font-semibold leading-none text-ink/[0.04] sm:text-[14vw]"
          aria-hidden
        >
          EMMANUEL GESA
        </motion.p>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-line/10 pt-8 text-center sm:flex-row sm:text-left">
          <p className="font-satoshi text-xs text-faint">
            © {year} {SITE.name}. All rights reserved.
          </p>
          <p className="font-satoshi text-xs text-faint">
            Designed &amp; built with intent.
          </p>
        </div>
      </div>
    </footer>
  );
}
