"use client";

import { motion } from "framer-motion";
import { TIMELINE, SITE } from "@/lib/data";
import { fadeUp, stagger, inView, EASE } from "@/lib/motion";
import SectionHeading from "@/components/ui/SectionHeading";

export default function About() {
  return (
    <section id="about" className="container-px py-section">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Left: heading + story */}
        <div className="lg:col-span-5">
          <SectionHeading
            index="02"
            label="About"
            title="Building digital products that solve real problems."
          />

          <motion.div
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={inView}
            className="mt-8 space-y-5 text-pretty text-base leading-relaxed text-muted"
          >
            <motion.p variants={fadeUp}>
              I&apos;m {SITE.name}, a digital product builder working from{" "}
              {SITE.location} with clients worldwide. I sit at the intersection
              of design and development — shaping how a product looks, feels, and
              behaves, then building it.
            </motion.p>
            <motion.p variants={fadeUp}>
              My approach is problem-first. Before a single pixel or line of
              code, I want to understand the business outcome. The result is work
              that&apos;s clean, fast, and genuinely useful — websites,
              dashboards, and products that move the needle.
            </motion.p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={inView}
            className="mt-10 grid grid-cols-3 gap-6 border-t border-line/10 pt-8"
          >
            {[
              { n: "10+", l: "Products shipped" },
              { n: "3+", l: "Years building" },
              { n: "100%", l: "Remote-ready" },
            ].map((s) => (
              <div key={s.l}>
                <p className="font-display text-3xl font-semibold text-ink sm:text-4xl">
                  {s.n}
                </p>
                <p className="mt-1 font-satoshi text-xs uppercase tracking-widest text-faint">
                  {s.l}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: professional timeline */}
        <div className="lg:col-span-6 lg:col-start-7">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={inView}
            className="eyebrow mb-8"
          >
            <span className="h-px w-8 bg-line/25" /> Timeline
          </motion.p>

          <ol className="relative">
            {/* Vertical rule that draws itself */}
            <motion.span
              aria-hidden
              className="absolute left-[7px] top-2 w-px origin-top bg-line/15"
              style={{ height: "calc(100% - 1rem)" }}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.2, ease: EASE }}
            />
            {TIMELINE.map((item, i) => (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, ease: EASE, delay: i * 0.08 }}
                className="relative mb-9 pl-10 last:mb-0"
              >
                <span className="absolute left-0 top-1.5 grid h-4 w-4 place-items-center rounded-full border border-accent bg-bg">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                <p className="font-satoshi text-xs font-medium uppercase tracking-widest text-accent">
                  {item.year}
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-md text-pretty text-sm leading-relaxed text-muted">
                  {item.detail}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
