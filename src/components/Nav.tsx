"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";
import Logo from "./Logo";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
      if (e.key === "Tab" && open && drawerRef.current) {
        const f = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button, [tabindex]:not([tabindex="-1"])'
        );
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled ? "bg-bg/90 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <nav className="max-w-[1400px] mx-auto px-5 md:px-8 h-[72px] md:h-[84px] flex items-center justify-between">
          <Link href="/" className="text-[1.65rem] md:text-[1.85rem] text-ink hover:text-accent transition-colors">
            <Logo />
          </Link>

          <ul className="hidden lg:flex items-center gap-8">
            {content.nav.links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-ink hover:text-accent text-[0.92rem] tracking-wide transition-colors"
                >
                  {l.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href={content.nav.cta.href}
              className="bg-ink text-on-accent px-5 py-3 rounded-full text-[0.88rem] tracking-wide hover:bg-accent transition-all min-h-[44px] inline-flex items-center"
            >
              {content.nav.cta.name}
            </a>
          </div>

          <button
            ref={triggerRef}
            type="button"
            className="lg:hidden p-3 -mr-3 min-h-[48px] min-w-[48px] flex flex-col items-end gap-1.5 justify-center"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
          >
            <span className="block w-7 h-px bg-ink" />
            <span className="block w-5 h-px bg-ink" />
            <span className="block w-7 h-px bg-ink" />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={drawerRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 bg-bg-section flex flex-col"
          >
            <div className="flex items-center justify-between h-[72px] px-5 md:px-8">
              <span className="text-[1.65rem] text-ink">
                <Logo />
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-ink min-h-[48px] min-w-[48px] flex items-center gap-2 justify-end text-[0.88rem]"
                aria-label="Close menu"
              >
                Close
                <span aria-hidden className="text-accent text-lg">×</span>
              </button>
            </div>
            <ul className="flex-1 overflow-y-auto px-6 md:px-10 py-10 flex flex-col justify-center gap-4">
              {content.nav.links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={reduced ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i + 0.1, duration: 0.5 }}
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block py-2 group"
                  >
                    <span className="display text-[12vw] sm:text-[8rem] leading-[1] text-ink group-hover:text-accent transition-colors">
                      {l.name}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="px-6 md:px-10 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <a
                href={content.nav.cta.href}
                onClick={() => setOpen(false)}
                className="bg-accent text-on-accent rounded-full px-6 py-3.5 text-[0.92rem] inline-flex items-center justify-center min-h-[48px]"
              >
                {content.nav.cta.name}
              </a>
              <span className="text-ink-muted text-[0.85rem]">Cambridge · Somerville · Boston</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
