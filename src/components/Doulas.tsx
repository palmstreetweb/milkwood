"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Doulas() {
  const reduced = useReducedMotion();
  const d = content.doulas;

  return (
    <section id="doulas" className="relative bg-bg-section py-24 md:py-36 overflow-hidden">
      {/* Background blob */}
      <div className="absolute -right-32 top-40 w-[320px] h-[320px] bg-accent-soft/25 blob-c pointer-events-none" aria-hidden />

      <div className="max-w-[1400px] mx-auto px-5 md:px-8 relative">
        <div className="grid md:grid-cols-12 gap-x-6 gap-y-8 mb-14 md:mb-20 items-end">
          <div className="md:col-span-7">
            <span className="label text-accent">{d.label}</span>
            <motion.h2
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
              className="display text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.05] tracking-[-0.02em] text-ink mt-4 max-w-[20ch]"
            >
              {d.heading.split(" ").map((w, i) => (
                <span key={i} className={w === "hand-picked" ? "italic text-accent" : ""}>
                  {w}{" "}
                </span>
              ))}
            </motion.h2>
          </div>
          <div className="md:col-span-5 md:pl-6">
            <p className="text-ink-muted text-[1rem] leading-[1.65] max-w-[44ch]">{d.body}</p>
          </div>
        </div>

        {/* Doula cards grid */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 md:gap-10">
          {d.list.map((doula, i) => (
            <motion.li
              key={doula.slug}
              initial={reduced ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: 0.06 * i }}
              className={`group ${i === 1 ? "lg:mt-12" : i === 4 ? "lg:mt-12" : ""}`}
            >
              <Link
                href={`/doulas/${doula.slug}`}
                className="block focus-visible:outline-2 focus-visible:outline-accent rounded-[28px]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden blob transition-[border-radius] duration-700 group-hover:rounded-[28px]">
                  <Image
                    src={doula.image.src}
                    alt={doula.image.alt}
                    fill
                    sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-3 right-3 bg-bg/85 backdrop-blur-sm rounded-full px-3 py-1 label text-ink">
                    {doula.location}
                  </div>
                </div>

                <div className="pt-5 px-1">
                  <h3 className="display text-[1.7rem] leading-tight text-ink group-hover:text-accent transition-colors">
                    {doula.name}
                  </h3>
                  <p className="mt-1 text-ink-muted text-[0.95rem]">{doula.role}</p>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {doula.certifications.slice(0, 2).map((c) => (
                      <li
                        key={c}
                        className="text-[0.78rem] tracking-[0.02em] bg-bg/80 text-ink-muted px-2.5 py-1 rounded-full"
                      >
                        {c}
                      </li>
                    ))}
                  </ul>

                  <p className="mt-4 text-ink text-[0.95rem] leading-[1.55]">
                    {doula.shortBio}
                  </p>

                  <div className="mt-5 flex items-center justify-between">
                    <span className="label text-accent group-hover:gap-3 inline-flex items-center gap-1.5 transition-all">
                      Read full bio
                      <span aria-hidden>→</span>
                    </span>
                    <span className="text-[0.8rem] text-ink-faint">{doula.availability}</span>
                  </div>
                </div>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
