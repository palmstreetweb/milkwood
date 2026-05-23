"use client";

import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Rhythm() {
  const reduced = useReducedMotion();
  const r = content.rhythm;

  return (
    <section id="rhythm" className="relative bg-ink text-on-accent py-24 md:py-36 overflow-hidden">
      {/* Soft glow blob */}
      <div className="absolute top-10 right-[-200px] w-[480px] h-[480px] rounded-full bg-accent/20 blur-3xl pointer-events-none" aria-hidden />

      <div className="max-w-[1400px] mx-auto px-5 md:px-8 relative">
        <div className="max-w-[800px] mb-14 md:mb-20">
          <span className="label text-accent">{r.label}</span>
          <motion.h2
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85 }}
            className="display text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] tracking-[-0.02em] mt-4"
          >
            {r.heading.split(" ").map((w, i) => (
              <span key={i} className={w === "actually" ? "italic text-accent" : ""}>
                {w}{" "}
              </span>
            ))}
          </motion.h2>
        </div>

        <ol className="grid md:grid-cols-2 gap-x-12 gap-y-12 md:gap-y-16">
          {r.days.map((d, i) => (
            <motion.li
              key={d.range}
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.07 * i }}
              className="relative pl-6 md:pl-9 border-l-2 border-accent/60"
            >
              <span
                className="absolute -left-3 top-0 w-5 h-5 rounded-full bg-accent"
                aria-hidden
              />
              <span className="label text-accent">{d.range}</span>
              <h3 className="display text-[2rem] md:text-[2.5rem] leading-[1.05] mt-3 text-on-accent">
                {d.title}
              </h3>
              <p className="mt-4 text-on-accent/80 text-[1rem] leading-[1.7] max-w-[44ch]">
                {d.body}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
