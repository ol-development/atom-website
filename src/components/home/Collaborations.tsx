"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { easeExpo } from "@/lib/animations";

const clients = [
  {
    name: "Zerodha",
    category: "Fintech",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "House of X",
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Superyou",
    category: "Wellness",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function Collaborations() {
  const [active, setActive] = useState(0);

  return (
    <section className="section-pad grid gap-10 md:grid-cols-2">
      {/* Left */}
      <div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-2 text-xs font-normal uppercase tracking-widest text-muted"
        >
          [04] Featured
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: easeExpo }}
          className="display-lg font-normal"
        >
          Explore Collaborations
        </motion.h2>

        <div className="mt-10">
          {clients.map(({ name, category }, index) => (
            <motion.button
              key={name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: easeExpo, delay: index * 0.08 }}
              onMouseEnter={() => setActive(index)}
              className={`group flex w-full items-center justify-between border-b border-border py-6 text-left transition duration-300 hover:translate-x-4 ${
                active === index ? "text-fg" : "text-muted"
              }`}
            >
              <span className="flex items-baseline gap-4">
                <span className="text-xs font-normal opacity-50">0{index + 1}</span>
                <span className="text-3xl font-normal md:text-4xl">{name}</span>
              </span>
              <span
                className={`text-xs font-normal uppercase tracking-widest transition ${
                  active === index ? "opacity-100" : "opacity-0"
                }`}
              >
                {category}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Right — image swap */}
      <div className="relative aspect-[4/5] overflow-hidden bg-panel">
        <AnimatePresence mode="wait">
          <motion.img
            key={active}
            src={clients[active].image}
            alt={clients[active].name}
            className="absolute inset-0 h-full w-full object-cover"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.55, ease: easeExpo }}
          />
        </AnimatePresence>
        {/* Client name overlay */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-6">
          <p className="text-sm font-normal uppercase tracking-widest text-white/60">
            {clients[active].category}
          </p>
          <p className="text-2xl font-normal text-white">{clients[active].name}</p>
        </div>
      </div>
    </section>
  );
}
