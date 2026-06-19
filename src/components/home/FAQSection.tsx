"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { easeExpo } from "@/lib/animations";

const faqs = [
  {
    q: "What is Atom Content Studio?",
    a: "Atom Content Studio is a content marketing studio that helps brands create strategic, high-impact content that moves audiences and supports business growth across digital channels.",
  },
  {
    q: "What services does Atom Content Studio offer?",
    a: "Atom Content Studio offers end-to-end content services including content strategy, copywriting, blog and article creation, brand storytelling, and ongoing content support tailored to your marketing goals.",
  },
  {
    q: "Who is Atom Content Studio a good fit for?",
    a: "Atom Content Studio is a good fit for startups, growing brands, and marketing teams that need a reliable content partner to plan, write, and optimize content that aligns with their brand voice and business objectives.",
  },
  {
    q: "How do I start working with Atom Content Studio?",
    a: "You can start by reviewing our services and submitting a contact or project inquiry form so the team can understand your needs and recommend the right engagement.",
  },
  {
    q: "Where is Atom Content Studio based?",
    a: "Atom Content Studio is based in Hyderabad, Telangana, and works with clients remotely, providing content strategy and creation services for brands in India and international markets.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number>(-1);

  return (
    <section className="border-b border-border px-5 py-12 md:px-10 md:py-16">
      <div className="grid gap-8 md:grid-cols-[minmax(220px,1fr)_minmax(0,2fr)] md:gap-12 lg:gap-16">

        {/* Left panel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: easeExpo }}
          className="flex flex-col items-center text-center md:sticky md:top-24 md:self-start"
        >
          <h2 className="display-md">
            Have Questions?
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted">
            Let us know how we can assist. We respond within 24 hours.
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="flex flex-col gap-2.5">
          {faqs.map(({ q, a }, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={q}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: easeExpo, delay: i * 0.05 }}
                className={`rounded-2xl border transition-colors duration-300 ${
                  isOpen ? "border-fg/20 bg-panel" : "border-border bg-bg"
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left md:px-5 md:py-5"
                >
                  <span
                    className="text-sm font-normal leading-snug md:text-base"
                    style={{ color: "var(--fg)" }}
                  >
                    {q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.35, ease: easeExpo }}
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border text-lg font-normal leading-none text-fg md:h-7 md:w-7"
                  >
                    +
                  </motion.span>
                </button>

                <div className={`grid transition-all duration-500 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <p className="px-4 pb-4 text-sm leading-7 text-muted md:px-5 md:pb-5">{a}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
