"use client";

import { motion } from "framer-motion";
import { SITE } from "@/lib/data";
import { fadeUp, stagger, inView } from "@/lib/motion";
import RevealText from "@/components/ui/RevealText";
import MagneticButton from "@/components/ui/MagneticButton";

const CHANNELS = [
  { label: "Email", href: `mailto:${SITE.email}`, handle: SITE.email },
  { label: "Phone", href: `tel:+234${SITE.phone.slice(1)}`, handle: SITE.phone },
  { label: "LinkedIn", href: SITE.socials.linkedin, handle: "in/emmanuelgesa" },
  { label: "GitHub", href: SITE.socials.github, handle: "@emmanuelgesa" },
];

export default function Contact() {
  return (
    <section id="contact" className="container-px py-section">
      <div className="overflow-hidden rounded-[2rem] border border-line/10 bg-surface px-6 py-16 shadow-soft sm:px-12 sm:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={inView}
            className="eyebrow justify-center"
          >
            <span className="text-accent">06</span>
            <span className="h-px w-8 bg-line/25" />
            Contact
          </motion.span>

          <RevealText
            as="h2"
            text={"Let's build something\nworth shipping."}
            splitBy="lines"
            className="mt-6 font-display text-display-md font-semibold leading-[1.02] text-balance text-ink"
          />

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={inView}
            transition={{ delay: 0.15 }}
            className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted"
          >
            Have a website, dashboard, or product in mind? I&apos;m available
            worldwide and currently taking on new work. Let&apos;s talk.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={inView}
            transition={{ delay: 0.25 }}
            className="mt-10 flex justify-center"
          >
            <MagneticButton
              href={`mailto:${SITE.email}`}
              variant="solid"
              ariaLabel="Send an email"
            >
              {SITE.email}
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" className="group-hover:translate-x-1 transition-transform duration-500 ease-editorial">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Channels */}
        <motion.ul
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="mx-auto mt-14 grid max-w-2xl grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line/10 bg-line/10 sm:grid-cols-2"
        >
          {CHANNELS.map((c) => {
            const external = c.href.startsWith("http");
            return (
              <motion.li key={c.label} variants={fadeUp} className="bg-surface">
                <a
                  href={c.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="group flex h-full flex-col gap-1 p-5 transition-colors duration-500 hover:bg-bg"
                >
                  <span className="font-satoshi text-xs uppercase tracking-widest text-faint">
                    {c.label}
                  </span>
                  <span className="link-underline w-fit break-words font-display text-base font-medium text-ink group-hover:text-accent">
                    {c.handle}
                  </span>
                </a>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
