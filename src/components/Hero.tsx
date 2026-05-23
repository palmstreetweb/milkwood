"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { content } from "@/lib/content";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const blobY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, -120]);
  const imgY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, 80]);

  const { eyebrow, headline, subhead, image, badges } = content.hero;

  return (
    <section
      id="top"
      ref={ref}
      className="relative pt-[100px] md:pt-[140px] pb-16 md:pb-28 overflow-hidden"
    >
      {/* Background blobs */}
      <motion.div
        style={{ y: blobY }}
        className="absolute -top-20 -left-32 w-[420px] h-[420px] bg-bg-warm/55 blob-breathe pointer-events-none"
        aria-hidden
      />
      <motion.div
        style={{ y: blobY }}
        className="absolute -top-10 right-[-180px] w-[480px] h-[480px] bg-accent-soft/40 blob blob-breathe pointer-events-none"
        aria-hidden
      />

      <div className="max-w-[1400px] mx-auto px-5 md:px-8 grid grid-cols-12 gap-x-5 md:gap-x-10 gap-y-12 items-center relative">
        {/* Headline column */}
        <div className="col-span-12 md:col-span-7 relative z-10">
          <motion.span
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="label text-accent inline-flex items-center gap-3 mb-6"
          >
            <span className="w-8 h-px bg-accent" />
            {eyebrow}
          </motion.span>

          <motion.h1
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="display text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.05] tracking-[-0.02em] text-ink"
          >
            {headline.split(" ").map((w, i) => (
              <span
                key={i}
                className={
                  w === "Soft," || w === "steady" || w === "forty" || w === "days."
                    ? "italic text-accent"
                    : ""
                }
              >
                {w}{" "}
              </span>
            ))}
          </motion.h1>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-8 max-w-[480px] text-ink-muted text-[1.05rem] md:text-[1.125rem] leading-[1.65]"
          >
            {subhead}
          </motion.p>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-9 flex flex-wrap gap-4 items-center"
          >
            <a
              href="#inquire"
              className="group inline-flex items-center gap-2 bg-ink text-on-accent rounded-full pl-7 pr-3 py-3 hover:bg-accent transition-colors min-h-[52px]"
            >
              <span className="text-[0.95rem]">Begin an inquiry</span>
              <span className="w-9 h-9 rounded-full bg-accent text-on-accent group-hover:bg-on-accent group-hover:text-ink flex items-center justify-center transition-colors">
                →
              </span>
            </a>
            <a
              href="#doulas"
              className="inline-flex items-center gap-2 text-ink hover:text-accent transition-colors text-[0.95rem] min-h-[44px]"
            >
              Meet the doulas →
            </a>
          </motion.div>

          {/* Badges */}
          <motion.dl
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-10 md:mt-14 grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-5"
          >
            {badges.map((b) => (
              <div key={b.label} className="flex flex-col">
                <dt className="display text-[2.25rem] md:text-[2.5rem] leading-none text-accent">
                  {b.value}
                </dt>
                <dd className="mt-1.5 text-ink-muted text-[0.85rem] leading-tight">
                  {b.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Image column */}
        <motion.div
          style={{ y: imgY }}
          initial={reduced ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="col-span-12 md:col-span-5 relative"
        >
          <div className="relative aspect-[4/5] w-full max-w-[480px] mx-auto blob overflow-hidden">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="(min-width:768px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          {/* Floating sticker */}
          <div className="absolute -bottom-4 -left-2 md:-left-4 bg-bg border border-ink/10 rounded-full px-5 py-3 shadow-sm flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <span className="text-[0.82rem] text-ink-muted">
              Now booking — Spring &apos;27 families
            </span>
          </div>
          {/* Secondary blob */}
          <div className="hidden md:block absolute -top-4 -right-4 w-24 h-24 bg-accent-soft/60 blob-c pointer-events-none" aria-hidden />
        </motion.div>
      </div>
    </section>
  );
}
