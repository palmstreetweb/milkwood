"use client";

import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

const tilts = ["-rotate-1", "rotate-1", "-rotate-2", "rotate-2"];

export default function Voices() {
  const reduced = useReducedMotion();
  const v = content.voices;

  return (
    <section id="voices" className="relative bg-bg py-24 md:py-36 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 md:px-8">
        <div className="max-w-[800px] mb-12 md:mb-16">
          <span className="label text-accent">{v.label}</span>
          <motion.h2
            initial={reduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="display text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] tracking-[-0.02em] text-ink mt-4"
          >
            {v.heading}
          </motion.h2>
        </div>

        <ul className="grid md:grid-cols-2 gap-7 md:gap-10">
          {v.items.map((item, i) => (
            <motion.li
              key={i}
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.07 * i }}
              className={`bg-bg-section rounded-[36px] p-7 md:p-10 ${tilts[i]} hover:rotate-0 transition-transform duration-500`}
            >
              <span className="display italic text-accent text-[4rem] leading-[0.5] block" aria-hidden>
                &ldquo;
              </span>
              <p className="mt-4 text-ink text-[1.05rem] md:text-[1.18rem] leading-[1.55]">
                {item.quote}
              </p>
              <div className="mt-7 pt-5 border-t border-ink/15 flex items-center justify-between gap-4">
                <span className="text-ink text-[0.95rem]">{item.family}</span>
                <span className="label text-ink-muted">{item.weeks}</span>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
