"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { easeExpo } from "@/lib/animations";

export default function AboutTeaser() {
  return (
    <section className="section-pad grid gap-16 md:grid-cols-2">
      {/* Left: big statement */}
      <motion.p
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.9, ease: easeExpo }}
        className="text-3xl font-normal leading-[1.25] md:text-[2.4rem]"
      >
        Design on the web is not static anymore. Today&apos;s brands need{" "}
        <em className="not-italic text-muted">energy, personality and meaning.</em>{" "}
        We bring strategy, design and storytelling together to build digital
        experiences that move fast and make people feel.
      </motion.p>

      {/* Right: heading + description + CTA */}
      <div className="flex flex-col justify-end gap-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: easeExpo, delay: 0.1 }}
        >
          <h2 className="display-md font-normal">Designing Iconic Brands Daily.</h2>
          <p className="mt-5 text-lg leading-8 text-muted">
            Your brand has a story. We make sure it is seen, felt and remembered
            through identities, websites and moments that turn attention into
            action.
          </p>
          <Link href="/about" className="pill group mt-8">
            Learn More{" "}
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: easeExpo, delay: 0.25 }}
          className="mt-8 grid grid-cols-3 gap-px border border-border"
        >
          {[
            ["200+", "Projects"],
            ["80+", "Brands"],
            ["4+", "Years"],
          ].map(([num, label]) => (
            <div key={label} className="bg-bg px-5 py-6">
              <p className="text-3xl font-normal">{num}</p>
              <p className="mt-1 text-xs font-normal uppercase tracking-widest text-muted">
                {label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
