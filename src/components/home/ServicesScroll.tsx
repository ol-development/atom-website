"use client";

import Link from "next/link";
import { ArrowRight, Boxes, Globe2, Package, PenTool, type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { easeExpo } from "@/lib/animations";

const services: { icon: LucideIcon; title: string; body: string; num: string }[] = [
  {
    num: "01",
    icon: PenTool,
    title: "Logo Design",
    body: "We make logos that feel right, scale beautifully and carry a clear idea — something your audience recognises instantly.",
  },
  {
    num: "02",
    icon: Boxes,
    title: "Brand Identity Development",
    body: "A brand is more than a logo. We build systems — colour, type, voice, motion — that stay consistent everywhere you show up.",
  },
  {
    num: "03",
    icon: Package,
    title: "Packaging Design",
    body: "Good packaging tells a story quickly, clearly and memorably. We design shelf-ready packaging that earns attention before anything else.",
  },
  {
    num: "04",
    icon: Globe2,
    title: "Website Design & Development",
    body: "Your website should work hard while feeling effortless to use. We build fast, responsive digital experiences that convert.",
  },
];

export default function ServicesScroll() {
  return (
    <section className="section-pad border-t border-border">
      <div className="mb-12 flex flex-wrap items-end gap-4">
        <span className="text-xs font-normal uppercase tracking-widest text-muted">[04]</span>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: easeExpo }}
          className="display-lg font-normal"
        >
          Services We Provide
        </motion.h2>
      </div>

      <div className="grid gap-px bg-border md:grid-cols-4">
        {services.map(({ icon: Icon, title, body, num }, index) => (
          <motion.article
            key={title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: easeExpo, delay: index * 0.08 }}
            className="group flex flex-col bg-bg p-8 transition-colors duration-300 hover:bg-panel"
          >
            <span className="mb-6 text-xs font-normal text-muted">{num}</span>
            <Icon className="h-12 w-12 transition duration-300 group-hover:scale-110" strokeWidth={1.5} />
            <h3 className="heading-card mt-8">{title}</h3>
            <p className="mt-3 flex-1 text-sm leading-7 text-muted">{body}</p>
            <div className="mt-8 flex items-center gap-2 text-xs font-normal uppercase tracking-widest text-muted transition duration-300 group-hover:text-fg">
              Explore
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
            </div>
          </motion.article>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
      >
        <Link href="/#services" className="pill mt-10">
          See All Services <ArrowRight className="h-4 w-4" />
        </Link>
      </motion.div>
    </section>
  );
}
