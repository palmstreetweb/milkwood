"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";
import { business } from "@/lib/business";

type Status = "idle" | "submitting" | "success";

export default function Inquire() {
  const reduced = useReducedMotion();
  const i = content.inquire;
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [vals, setVals] = useState({
    name: "",
    email: "",
    due: "",
    plan: "Daylight Care",
    notes: "",
  });

  const validate = () => {
    const next: Record<string, string> = {};
    if (!vals.name.trim()) next.name = "We'd love to know what to call you.";
    if (!vals.email.trim()) next.email = "An email so we can reply.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(vals.email))
      next.email = "That email looks slightly off.";
    if (!vals.notes.trim()) next.notes = "Even a sentence is a starting point.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");
    await new Promise((r) => setTimeout(r, 800));
    setStatus("success");
  };

  return (
    <section
      id="inquire"
      className="relative bg-bg-warm py-24 md:py-36 overflow-hidden"
    >
      <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-[640px] h-[640px] bg-bg/50 blob-breathe pointer-events-none" aria-hidden />

      <div className="max-w-[1100px] mx-auto px-5 md:px-8 grid md:grid-cols-12 gap-x-8 gap-y-12 relative">
        <div className="md:col-span-5">
          <span className="label text-accent">{i.label}</span>
          <motion.h2
            initial={reduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.05] tracking-[-0.02em] text-ink mt-4 max-w-[16ch]"
          >
            {i.heading.split(" ").map((w, idx) => (
              <span key={idx} className={idx === 4 ? "italic text-accent" : ""}>
                {w}{" "}
              </span>
            ))}
          </motion.h2>
          <p className="mt-5 text-ink text-[1rem] leading-[1.65] max-w-[42ch]">{i.body}</p>

          <dl className="mt-8 space-y-4 border-t border-ink/15 pt-5">
            <div>
              <dt className="label text-ink-muted">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${business.email}`} className="text-ink hover:text-accent transition-colors break-all">
                  {business.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="label text-ink-muted">Studio phone</dt>
              <dd className="mt-1">
                <a href={`tel:${business.phone.replace(/[^0-9+]/g, "")}`} className="text-ink hover:text-accent transition-colors">
                  {business.phone}
                </a>
                <span className="text-ink-muted ml-2 text-[0.88rem]">(rings Tue–Fri)</span>
              </dd>
            </div>
            <div>
              <dt className="label text-ink-muted">Where</dt>
              <dd className="mt-1 text-ink leading-[1.55] text-[0.95rem]">{business.address}</dd>
            </div>
          </dl>
        </div>

        <div className="md:col-span-7">
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-bg rounded-[36px] p-8 md:p-12"
                role="status"
              >
                <div className="display text-[3rem] leading-none text-accent" aria-hidden>
                  ✿
                </div>
                <h3 className="display text-[clamp(1.85rem,3vw,2.5rem)] leading-tight mt-4 text-ink">
                  Your note is in.
                </h3>
                <p className="mt-3 text-ink text-[1rem] leading-[1.65] max-w-[42ch]">
                  A Milkwood doula will reply inside 48 hours, with two suggested call times.
                  No automation, no marketing — just a person.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStatus("idle");
                    setVals({ name: "", email: "", due: "", plan: "Daylight Care", notes: "" });
                  }}
                  className="mt-6 label text-accent hover:text-ink inline-flex items-center gap-2 min-h-[44px]"
                >
                  Send another →
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={onSubmit}
                noValidate
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-bg rounded-[36px] p-7 md:p-10 grid gap-5"
              >
                <Field
                  id="name"
                  label="Your name"
                  value={vals.name}
                  error={errors.name}
                  onChange={(v) => setVals((s) => ({ ...s, name: v }))}
                />
                <Field
                  id="email"
                  label="Your email"
                  type="email"
                  value={vals.email}
                  error={errors.email}
                  onChange={(v) => setVals((s) => ({ ...s, email: v }))}
                />
                <Field
                  id="due"
                  label="Estimated due date (optional)"
                  type="date"
                  value={vals.due}
                  onChange={(v) => setVals((s) => ({ ...s, due: v }))}
                />
                <div>
                  <label htmlFor="plan" className="label text-ink-muted block mb-2">
                    Curious about
                  </label>
                  <select
                    id="plan"
                    value={vals.plan}
                    onChange={(e) => setVals((s) => ({ ...s, plan: e.target.value }))}
                    className="w-full bg-bg-section border border-ink/10 rounded-full px-4 py-3 text-ink min-h-[48px]"
                  >
                    <option>Daylight Care</option>
                    <option>Moonlight Care</option>
                    <option>Full Season</option>
                    <option>Not sure yet — open to suggestions</option>
                    <option>Sliding-scale / referral</option>
                  </select>
                </div>
                <Field
                  id="notes"
                  label="What can you tell us?"
                  value={vals.notes}
                  error={errors.notes}
                  onChange={(v) => setVals((s) => ({ ...s, notes: v }))}
                  textarea
                />
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="mt-2 bg-ink text-on-accent rounded-full pl-6 pr-3 py-3 inline-flex items-center justify-between gap-3 hover:bg-accent transition-colors disabled:opacity-60 min-h-[56px] group"
                >
                  <span className="text-[0.95rem]">
                    {status === "submitting" ? "Sending…" : "Send the note"}
                  </span>
                  <span className="w-10 h-10 rounded-full bg-accent text-on-accent group-hover:bg-on-accent group-hover:text-ink flex items-center justify-center transition-colors">
                    →
                  </span>
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  textarea = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  textarea?: boolean;
}) {
  return (
    <div className="flex flex-col">
      <label htmlFor={id} className="label text-ink-muted mb-2">
        {label}
      </label>
      {textarea ? (
        <textarea
          id={id}
          name={id}
          rows={5}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined}
          className="bg-bg-section border border-ink/10 rounded-[20px] px-4 py-3 text-ink placeholder:text-ink-faint outline-none focus:border-accent transition-colors resize-none"
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined}
          className="bg-bg-section border border-ink/10 rounded-full px-4 py-3 text-ink placeholder:text-ink-faint outline-none focus:border-accent transition-colors min-h-[48px]"
        />
      )}
      {error && (
        <span id={`${id}-err`} className="mt-2 text-[0.82rem] text-accent">
          {error}
        </span>
      )}
    </div>
  );
}
