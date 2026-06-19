"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { news } from "@/data/news";
import ContactCTA from "@/components/home/ContactCTA";
import { easeExpo } from "@/lib/animations";

export default function InsightsPage() {
  return (
    <>
      {/* Page header, heading left, intro right (per wireframe) */}
      <section className="border-b border-border px-5 pb-12 pt-28 md:px-10 md:pb-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeExpo }}
            className="text-[83px] font-normal leading-[0.93] tracking-[-0.025em] text-fg max-md:text-[clamp(2.8rem,16vw,83px)]"
          >
            Insights
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeExpo, delay: 0.15 }}
            className="max-w-sm text-base leading-7 text-muted md:text-right"
          >
            Practical reads on video production, content strategy, and building brands
            through storytelling, straight from the a-tom. Content team.
          </motion.p>
        </div>
      </section>

      {/* Blog card grid, rounded cards with category pill (per image 1) */}
      <section className="px-5 py-12 md:px-10 md:py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:gap-8">
          {news.map((post, index) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: easeExpo, delay: (index % 2) * 0.08 }}
            >
              <Link
                href={`/news/${post.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-bg transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.25)]"
              >
                {/* Image with category pill */}
                <div className="relative aspect-[16/10] overflow-hidden bg-panel">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="image-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute right-4 top-4 rounded-full bg-bg/95 px-3.5 py-1.5 text-[11px] font-normal uppercase tracking-wider text-fg shadow-sm backdrop-blur">
                    {post.category}
                  </span>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <h2
                    className="text-fg transition-colors group-hover:text-muted"
                    style={{
                      fontFamily: 'var(--font-spartan, "Helvetica Neue"), sans-serif',
                      fontWeight: 400,
                      fontSize: "clamp(1.05rem, 1.4vw, 1.35rem)",
                      lineHeight: 1.22,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {post.title}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-muted">{post.excerpt}</p>

                  <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                    <span className="text-[11px] font-normal uppercase tracking-widest text-muted">
                      {post.date} · {post.readTime}
                    </span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
