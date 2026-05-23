"use client";

import { motion, useReducedMotion } from "motion/react";
import { content, type Care as CareItem } from "@/lib/content";

const Icon = ({ name }: { name: CareItem["icon"] }) => {
  if (name === "moon") {
    return (
      <svg viewBox="0 0 48 48" className="w-12 h-12" aria-hidden>
        <path
          d="M30 6 C 18 8, 12 18, 14 30 C 16 40, 26 44, 36 40 C 28 38, 22 32, 22 24 C 22 16, 26 10, 30 6 Z"
          fill="currentColor"
        />
      </svg>
    );
  }
  if (name === "sun") {
    return (
      <svg viewBox="0 0 48 48" className="w-12 h-12" aria-hidden>
        <circle cx="24" cy="24" r="9" fill="currentColor" />
        <g stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
          <line x1="24" y1="4" x2="24" y2="10" />
          <line x1="24" y1="38" x2="24" y2="44" />
          <line x1="4" y1="24" x2="10" y2="24" />
          <line x1="38" y1="24" x2="44" y2="24" />
          <line x1="10" y1="10" x2="14" y2="14" />
          <line x1="34" y1="34" x2="38" y2="38" />
          <line x1="38" y1="10" x2="34" y2="14" />
          <line x1="14" y1="34" x2="10" y2="38" />
        </g>
      </svg>
    );
  }
  if (name === "leaf") {
    return (
      <svg viewBox="0 0 48 48" className="w-12 h-12" aria-hidden>
        <path
          d="M24 4 C 38 8, 44 22, 38 36 C 30 44, 18 42, 12 34 C 6 24, 12 10, 24 4 Z"
          fill="currentColor"
        />
        <path d="M22 12 Q 18 24, 24 38" stroke="var(--color-bg)" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" className="w-12 h-12" aria-hidden>
      <path
        d="M8 22 Q 24 12, 40 22 Q 38 36, 24 40 Q 10 36, 8 22 Z"
        fill="currentColor"
      />
    </svg>
  );
};

export default function Care() {
  const reduced = useReducedMotion();
  const c = content.care;

  return (
    <section id="care" className="relative bg-bg py-24 md:py-36">
      <div className="max-w-[1400px] mx-auto px-5 md:px-8">
        <div className="max-w-[800px] mb-14 md:mb-20">
          <span className="label text-accent">{c.label}</span>
          <motion.h2
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="display text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.05] tracking-[-0.02em] text-ink mt-4"
          >
            {c.heading.split(" ").map((w, i) => (
              <span key={i} className={w === "rhythms" ? "italic text-accent" : ""}>
                {w}{" "}
              </span>
            ))}
          </motion.h2>
          <p className="mt-5 text-ink-muted text-[1.05rem] leading-[1.65] max-w-[58ch]">
            {c.intro}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-7">
          {c.items.map((item, i) => (
            <motion.article
              key={item.slug}
              initial={reduced ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.08 * i }}
              className="relative bg-bg-section rounded-[36px] p-7 md:p-9 flex flex-col group hover:bg-bg-warm transition-colors duration-500"
            >
              <div className="text-accent mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 origin-bottom-left">
                <Icon name={item.icon} />
              </div>

              <h3 className="display text-[2rem] md:text-[2.4rem] leading-[1.05] tracking-[-0.015em] text-ink">
                {item.name}
              </h3>
              <span className="mt-2 text-ink-muted text-[0.85rem] uppercase tracking-[0.12em]">
                {item.cadence}
              </span>

              <p className="mt-5 text-ink text-[0.98rem] leading-[1.6]">
                {item.description}
              </p>

              <ul className="mt-6 space-y-2.5 text-ink text-[0.92rem]">
                {item.inclusions.map((inc) => (
                  <li key={inc} className="flex gap-3">
                    <span className="text-accent shrink-0">·</span>
                    {inc}
                  </li>
                ))}
              </ul>

              <div className="mt-7 pt-5 border-t border-ink/10 flex items-center justify-between">
                <span className="text-ink display text-[1.15rem]">{item.startingPrice}</span>
                <a
                  href="#inquire"
                  className="label text-accent hover:text-ink transition-colors flex items-center gap-2 min-h-[40px]"
                >
                  Inquire →
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
