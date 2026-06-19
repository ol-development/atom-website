"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { news } from "@/data/news";
import { easeExpo } from "@/lib/animations";

function RevealImage({
  src, alt, delay = 0, className = "",
}: {
  src: string; alt: string; delay?: number; className?: string;
}) {
  return (
    <div className={`overflow-hidden bg-panel ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        initial={{ y: "12%", scale: 1.12 }}
        whileInView={{ y: "0%", scale: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.9, ease: easeExpo, delay }}
        className="h-full w-full object-cover"
      />
    </div>
  );
}

export default function BlogsSection() {
  const [featured, ...rest] = news.slice(0, 5);

  return (
    <section className="border-b border-border px-5 py-12 md:py-16 md:px-10">
      {/* Header */}
      <div className="mb-8 flex items-end justify-between md:mb-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: easeExpo }}
          className="font-normal leading-[0.93] tracking-[-0.025em] text-fg text-[34px] md:text-[60px]"
        >
          Insights
        </motion.h2>
        <Link href="/news" className="flex items-center gap-1 text-sm font-normal transition hover:text-muted">
          All Posts <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Mobile: simple stack */}
      <div className="flex flex-col gap-6 md:hidden">
        {news.slice(0, 5).map((post, i) => (
          <motion.article
            key={post.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: easeExpo, delay: i * 0.06 }}
            className="group"
          >
            <Link href={`/news/${post.slug}`}>
              <RevealImage src={post.image} alt={post.title} delay={i * 0.06} className="aspect-[16/9] rounded-xl" />
              <div className="mt-3">
                <p className="text-[11px] font-normal uppercase tracking-widest text-muted">{post.date}</p>
                <h3 className="heading-card mt-1.5 transition-colors group-hover:text-muted">
                  {post.title}
                </h3>
              </div>
            </Link>
          </motion.article>
        ))}
      </div>

      {/* Desktop: magazine grid */}
      <div className="hidden md:grid md:grid-cols-3 md:gap-4">
        {/* Featured — spans 2 rows */}
        <motion.article
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: easeExpo }}
          className="group md:row-span-2"
        >
          <Link href={`/news/${featured.slug}`} className="flex h-full flex-col">
            <RevealImage
              src={featured.image}
              alt={featured.title}
              delay={0}
              className="flex-1 rounded-t-xl"
            />
            <div className="mt-3">
              <p className="text-[11px] font-normal uppercase tracking-widest text-muted">{featured.date}</p>
              <h3 className="heading-card mt-1.5 transition-colors group-hover:text-muted">
                {featured.title}
              </h3>
            </div>
          </Link>
        </motion.article>

        {/* 4 smaller posts */}
        {rest.map((post, i) => (
          <motion.article
            key={post.slug}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: easeExpo, delay: (i + 1) * 0.07 }}
            className="group"
          >
            <Link href={`/news/${post.slug}`}>
              <RevealImage
                src={post.image}
                alt={post.title}
                delay={(i + 1) * 0.07}
                className="aspect-[16/10] rounded-xl"
              />
              <div className="mt-3">
                <p className="text-[11px] font-normal uppercase tracking-widest text-muted">{post.date}</p>
                <h3 className="heading-card mt-1.5 transition-colors group-hover:text-muted">
                  {post.title}
                </h3>
              </div>
            </Link>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
