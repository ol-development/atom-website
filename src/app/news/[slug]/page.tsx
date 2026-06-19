"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { use } from "react";
import { news } from "@/data/news";
import { easeExpo } from "@/lib/animations";

export default function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const post = news.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = news.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article className="pt-28">
      {/* Header */}
      <header className="mx-auto max-w-3xl px-5 md:px-0">
        <Link
          href="/news"
          className="inline-flex items-center gap-2 text-[11px] font-normal uppercase tracking-widest text-muted transition hover:text-fg"
        >
          <ArrowLeft className="h-4 w-4" /> All Insights
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easeExpo }}
          className="mt-8"
        >
          <span className="inline-flex rounded-full border border-border px-3.5 py-1.5 text-[11px] font-normal uppercase tracking-wider text-fg">
            {post.category}
          </span>

          <h1
            className="display-md mt-6"
          >
            {post.title}
          </h1>

          <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
            <span className="font-normal text-fg">{post.author}</span>
            <span aria-hidden>·</span>
            <span>{post.date}</span>
            <span aria-hidden>·</span>
            <span>{post.readTime}</span>
          </div>
        </motion.div>
      </header>

      {/* Cover image */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: easeExpo, delay: 0.1 }}
        className="mx-auto mt-10 max-w-4xl px-5 md:px-0"
      >
        <div className="aspect-[16/9] overflow-hidden rounded-3xl bg-panel">
          <img src={post.image} alt={post.title} className="image-cover" />
        </div>
      </motion.div>

      {/* Body */}
      <div className="mx-auto mt-14 max-w-3xl px-5 md:px-0">
        <p className="mt-0 text-lg leading-9 text-muted">
          {post.intro}
        </p>

        {post.sections.map((section) => (
          <section key={section.heading} className="mt-12">
            <h3 className="heading-card">
              {section.heading}
            </h3>
            {section.body.map((para, i) => (
              <p key={i} className="mt-4 text-lg leading-9 text-muted">
                {para}
              </p>
            ))}
          </section>
        ))}

        {/* Closing note */}
        <div className="mt-16 rounded-3xl bg-panel p-8 md:p-10">
          <p className="text-[11px] font-normal uppercase tracking-widest text-muted">
            The a-tom. Perspective
          </p>
          <p className="mt-4 text-lg leading-8 md:text-xl">
            Great content isn&apos;t an accident, it&apos;s a system. If you&apos;re ready to build
            one for your brand, we&apos;d love to help.
          </p>
        </div>
      </div>

      {/* Related posts */}
      <section className="mt-20 border-t border-border px-5 py-16 md:px-10">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="display-md">
            Keep reading
          </h2>
          <Link
            href="/news"
            className="flex items-center gap-1 text-sm font-normal transition hover:text-muted"
          >
            All Posts <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-3 lg:gap-8">
          {related.map((rel) => (
            <Link
              key={rel.slug}
              href={`/news/${rel.slug}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-bg transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.25)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-panel">
                <img
                  src={rel.image}
                  alt={rel.title}
                  className="image-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute right-4 top-4 rounded-full bg-bg/95 px-3 py-1 text-[10px] font-normal uppercase tracking-wider text-fg shadow-sm backdrop-blur">
                  {rel.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="heading-card transition-colors group-hover:text-muted">
                  {rel.title}
                </h3>
                <span className="mt-4 text-[11px] font-normal uppercase tracking-widest text-muted">
                  {rel.date} · {rel.readTime}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
