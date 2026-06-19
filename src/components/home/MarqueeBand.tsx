"use client";

import { motion } from "framer-motion";

const line1 = "[ ! ] Be the brand they never stop talking about";
const line2 = "Strategy · Design · Performance · Branding · Identity · Packaging";

export default function MarqueeBand() {
  return (
    <section className="marquee-wrap overflow-hidden border-y border-border">
      {/* Row 1 — forward */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="border-b border-border/50 py-4"
      >
        <div className="marquee marquee-fast gap-10 text-2xl font-normal italic text-muted">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="shrink-0 px-4">
              {line1}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Row 2 — reverse */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.35 }}
        className="py-4"
      >
        <div className="marquee marquee-reverse gap-10 text-sm font-normal uppercase tracking-[0.25em] text-muted/60">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="shrink-0 px-4">
              {line2}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
