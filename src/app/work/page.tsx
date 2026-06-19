"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import works, { workCategories } from "@/data/works";
import ContactCTA from "@/components/home/ContactCTA";
import { easeExpo } from "@/lib/animations";

export default function WorkPage() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? works
      : works.filter((w) => w.category.includes(active));

  return (
    <>
      {/* Header */}
      <section className="section-pad border-b border-border pt-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: easeExpo }}
            className="display-lg"
          >
            Our Work
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeExpo, delay: 0.15 }}
            className="max-w-sm text-base leading-7 text-muted md:pt-3"
          >
            A selection of video projects, brand films, and social campaigns
            we&apos;ve produced for ambitious brands across India and beyond.
          </motion.p>
        </div>

        {/* Pill categories */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeExpo, delay: 0.25 }}
          className="mt-10 flex flex-wrap gap-2.5"
        >
          {workCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`rounded-full border px-5 py-2 text-sm font-normal transition-all duration-300 ${
                active === cat
                  ? "border-fg bg-fg text-bg"
                  : "border-border text-muted hover:border-fg hover:text-fg"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>
      </section>

      {/* Grid — 3 per row */}
      <section className="px-5 py-12 md:px-10 md:py-16">
        <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((work, index) => (
            <motion.div
              key={work.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.6,
                ease: easeExpo,
                delay: (index % 3) * 0.08,
              }}
            >
              <Link href={`/work/${work.slug}`} className="group block">
                {/* Thumbnail */}
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-panel">
                  <img
                    src={work.thumbnail}
                    alt={work.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  {/* Play button — always visible, stronger on hover */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-black/20 backdrop-blur-sm transition duration-300 group-hover:scale-110 group-hover:bg-black/40">
                      <Play className="h-5 w-5 translate-x-0.5 fill-white text-white" />
                    </div>
                  </div>
                </div>

                {/* Meta row */}
                <div className="mt-3 flex items-center justify-between text-[10px] font-normal uppercase tracking-[0.18em] text-muted">
                  <span>{work.brand}</span>
                  <span>{work.year}</span>
                </div>

                {/* Title */}
                <h2 className="heading-card mt-1 uppercase transition-colors group-hover:text-muted">
                  {work.title}
                </h2>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
