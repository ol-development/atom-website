"use client";

import { motion } from "framer-motion";
import { easeExpo } from "@/lib/animations";

export default function CTASection() {
  return (
    <section className="cta-swap relative overflow-hidden px-4 py-24 md:px-10 md:py-32">
      {/* Background marquee text */}
      <div className="pointer-events-none absolute inset-0 flex items-center overflow-hidden opacity-[0.04]">
        <div className="marquee gap-8 whitespace-nowrap text-[18vw] font-normal uppercase leading-none">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i}>Stand Out&nbsp;</span>
          ))}
        </div>
      </div>

      <div className="relative mx-auto max-w-5xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: easeExpo }}
          className="heading-card opacity-60"
        >
          So, are you ready to stand out?
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: easeExpo, delay: 0.1 }}
          className="display-lg mt-4"
        >
          Design it once.
          <br />
          Design it right.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: easeExpo, delay: 0.25 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="mailto:hello@dzinr.in"
            className="text-sm font-normal opacity-50 transition hover:opacity-100"
          >
            hello@dzinr.in
          </a>
        </motion.div>
      </div>
    </section>
  );
}
