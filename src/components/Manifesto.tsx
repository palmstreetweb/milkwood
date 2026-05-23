"use client";

import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Manifesto() {
  const reduced = useReducedMotion();
  const m = content.manifesto;

  return (
    <section id="manifesto" className="relative bg-bg-section py-24 md:py-36 overflow-hidden">
      {/* Decorative blob */}
      <div className="absolute -left-32 top-20 w-[280px] h-[280px] bg-bg-warm/60 blob-b pointer-events-none" aria-hidden />

      <div className="max-w-[1400px] mx-auto px-5 md:px-8 grid grid-cols-12 gap-x-5 md:gap-x-10 gap-y-10 relative">
        <div className="col-span-12 md:col-span-3">
          <span className="label text-accent">{m.label}</span>
        </div>
        <div className="col-span-12 md:col-span-9">
          <motion.h2
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="display text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.08] tracking-[-0.015em] text-ink max-w-[22ch]"
          >
            {m.title.split(" ").map((w, i) => (
              <span key={i} className={w === "season." ? "italic text-accent" : ""}>
                {w}{" "}
              </span>
            ))}
          </motion.h2>

          <div className="mt-10 md:mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-7 md:gap-10">
            {m.body.map((p, i) => (
              <motion.p
                key={i}
                initial={reduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: 0.1 * i, duration: 0.7 }}
                className="text-ink text-[1.02rem] leading-[1.7]"
              >
                <span className="block label text-ink-muted mb-3">{String(i + 1).padStart(2, "0")}</span>
                {p}
              </motion.p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
