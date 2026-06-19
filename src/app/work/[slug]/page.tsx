"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import works from "@/data/works";
import ContactCTA from "@/components/home/ContactCTA";
import { easeExpo } from "@/lib/animations";
import { use, useEffect } from "react";

/* Loads Instagram embed.js once and processes blockquotes */
function InstagramEmbed({ postUrl }: { postUrl: string }) {
  useEffect(() => {
    const win = window as Window & { instgrm?: { Embeds: { process: () => void } } };
    if (win.instgrm) {
      win.instgrm.Embeds.process();
      return;
    }
    const script = document.createElement("script");
    script.src = "https://www.instagram.com/embed.js";
    script.async = true;
    document.body.appendChild(script);
  }, [postUrl]);

  return (
    <div className="flex justify-center py-10 px-5">
      <blockquote
        className="instagram-media"
        data-instgrm-captioned
        data-instgrm-permalink={postUrl}
        data-instgrm-version="14"
        style={{
          background: "#FFF",
          border: "0",
          borderRadius: "3px",
          boxShadow: "0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15)",
          margin: "1px",
          maxWidth: "540px",
          minWidth: "326px",
          padding: "0",
          width: "calc(100% - 2px)",
        }}
      />
    </div>
  );
}

export default function WorkDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const work = works.find((w) => w.slug === slug);
  if (!work) notFound();

  const next = works[(works.indexOf(work) + 1) % works.length];
  const cs = work.caseStudy;

  return (
    <>
      {/* Cover hero */}
      <section className="relative flex min-h-[60vh] items-end overflow-hidden bg-panel p-5 pt-28 md:min-h-[70vh] md:p-10">
        <img
          src={work.thumbnail}
          alt={work.title}
          className="absolute inset-0 h-full w-full object-cover"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: easeExpo }}
          className="relative"
        >
          <p className="mb-3 text-[11px] font-normal uppercase tracking-widest text-white/50">
            {work.brand} · {work.sector} · {work.year}
          </p>
          <h1 className="display-lg font-normal text-white">{work.title}</h1>
        </motion.div>
      </section>

      {/* Meta strip */}
      <section className="grid divide-y divide-border border-b border-t border-border md:grid-cols-4 md:divide-x md:divide-y-0">
        {[
          ["Year", work.year],
          ["Brand", work.brand],
          ["Sector", work.sector],
          ["Format", work.category.join(", ")],
        ].map(([label, value]) => (
          <div key={label} className="px-5 py-6 md:px-8">
            <p className="text-[11px] font-normal uppercase tracking-widest text-muted">{label}</p>
            <p className="mt-2 font-normal">{value}</p>
          </div>
        ))}
      </section>

      {/* Video / Reel embed */}
      <section className="border-b border-border bg-[#0a0a0a]">
        {work.embedType === "youtube" ? (
          <div className="relative w-full" style={{ paddingTop: "56.25%" }}>
            <iframe
              src={`${work.embedUrl}${work.embedUrl.includes("?") ? "&" : "?"}rel=0&modestbranding=1`}
              title={work.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
        ) : (
          <InstagramEmbed postUrl={work.embedUrl} />
        )}
      </section>

      {/* Description */}
      <section className="border-b border-border px-5 py-14 md:px-10 md:py-20">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: easeExpo }}
          className="max-w-4xl text-2xl font-normal leading-relaxed md:text-3xl"
        >
          {work.description}
        </motion.p>
      </section>

      {/* Case study */}
      {cs && (
        <section className="border-b border-border">
          {/* Summary */}
          <div className="border-b border-border px-5 py-12 md:px-10 md:py-16">
            <p className="mb-4 text-[11px] font-normal uppercase tracking-widest text-muted">
              Project Summary
            </p>
            <p className="max-w-4xl text-lg leading-9 text-muted">{cs.summary}</p>
          </div>

          {/* The Why */}
          <div className="border-b border-border px-5 py-12 md:px-10 md:py-16">
            <p className="mb-4 text-[11px] font-normal uppercase tracking-widest text-muted">
              The Why
            </p>
            <p className="max-w-4xl text-lg leading-9 text-muted">{cs.why}</p>
          </div>

          {/* Solution */}
          <div className="border-b border-border px-5 py-12 md:px-10 md:py-16">
            <p className="mb-4 text-[11px] font-normal uppercase tracking-widest text-muted">
              The Solution
            </p>
            <p className="max-w-4xl text-lg leading-9 text-muted">{cs.solution}</p>
          </div>

          {/* Reach */}
          <div className="border-b border-border px-5 py-12 md:px-10 md:py-16">
            <p className="mb-6 text-[11px] font-normal uppercase tracking-widest text-muted">
              Reach
            </p>
            <ul className="flex flex-col gap-3">
              {cs.reach.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-lg leading-8 text-muted">
                  <span className="mt-3 h-1 w-1 shrink-0 rounded-full bg-muted" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Impact */}
          <div className="px-5 py-12 md:px-10 md:py-16">
            <p className="mb-4 text-[11px] font-normal uppercase tracking-widest text-muted">
              Impact
            </p>
            <p className="max-w-4xl text-lg leading-9 text-muted">{cs.impact}</p>
          </div>
        </section>
      )}

      {/* Next project */}
      <section className="border-b border-border px-5 py-12 md:px-10">
        <Link href={`/work/${next.slug}`} className="group block">
          <p className="text-[11px] font-normal uppercase tracking-widest text-muted">Next Project</p>
          <div className="mt-3 flex items-center justify-between gap-6">
            <h2 className="display-md font-normal transition-transform duration-300 group-hover:translate-x-3">
              {next.title}
            </h2>
            <ArrowUpRight className="h-8 w-8 shrink-0 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
          </div>
        </Link>
      </section>

      <ContactCTA />
    </>
  );
}
