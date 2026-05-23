"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const reduced = useReducedMotion();
  const f = content.faq;

  return (
    <section id="faq" className="bg-bg-section py-24 md:py-36">
      <div className="max-w-[1100px] mx-auto px-5 md:px-8">
        <div className="text-center mb-12 md:mb-16">
          <span className="label text-accent">{f.label}</span>
          <h2 className="display text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] tracking-[-0.02em] text-ink mt-3 max-w-[20ch] mx-auto">
            {f.heading}
          </h2>
        </div>

        <ul className="space-y-4">
          {f.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={i} className="bg-bg rounded-[24px] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-baseline justify-between gap-4 p-6 md:p-7 text-left min-h-[64px] group"
                  aria-expanded={isOpen}
                >
                  <span className="display text-[1.3rem] md:text-[1.55rem] leading-tight text-ink group-hover:text-accent transition-colors">
                    {item.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-accent display text-[1.8rem] leading-none shrink-0"
                    aria-hidden
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={reduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={reduced ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                      exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 md:px-7 pb-7 pr-8 md:pr-16 text-ink-muted text-[1rem] leading-[1.7] max-w-[62ch]">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
