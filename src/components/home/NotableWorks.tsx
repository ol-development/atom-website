"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Play, X } from "lucide-react";
import { featuredWorks, type Work } from "@/data/works";
import { easeExpo } from "@/lib/animations";

/* ─ Instagram reel embed (blockquote + embed.js) ─────────────────── */
function InstagramReel({ postUrl }: { postUrl: string }) {
  useEffect(() => {
    const win = window as Window & { instgrm?: { Embeds: { process: () => void } } };
    if (win.instgrm) { win.instgrm.Embeds.process(); return; }
    const s = document.createElement("script");
    s.src = "https://www.instagram.com/embed.js";
    s.async = true;
    document.body.appendChild(s);
  }, [postUrl]);
  return (
    <div className="flex justify-center py-6 px-4">
      <blockquote
        className="instagram-media"
        data-instgrm-captioned
        data-instgrm-permalink={postUrl}
        data-instgrm-version="14"
        style={{ background: "#FFF", border: 0, borderRadius: 3, boxShadow: "0 0 1px 0 rgba(0,0,0,.5),0 1px 10px 0 rgba(0,0,0,.15)", margin: "1px", maxWidth: 540, minWidth: 326, padding: 0, width: "calc(100% - 2px)" }}
      />
    </div>
  );
}

/* ─ Inline video modal ───────────────────────────────────────────── */
function VideoModal({ work, onClose }: { work: Work; onClose: () => void }) {
  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95"
      onClick={onClose}
    >
      {/* Modal box — stop propagation so clicking the video doesn't close */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.35, ease: easeExpo }}
        className="relative w-full max-w-5xl px-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar: title + buttons */}
        <div className="mb-3 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-normal uppercase tracking-widest text-white/40">
              {work.brand} · {work.sector}
            </p>
            <p className="mt-0.5 text-base font-normal text-white">{work.title}</p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href={`/work/${work.slug}`}
              className="flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-1.5 text-[11px] font-normal uppercase tracking-widest text-white/70 transition hover:border-white/60 hover:text-white"
            >
              Case Study <ArrowUpRight className="h-3 w-3" />
            </Link>
            <button
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/60 transition hover:border-white/60 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Video */}
        {work.embedType === "youtube" ? (
          <div className="relative w-full overflow-hidden rounded-2xl bg-black" style={{ paddingTop: "56.25%" }}>
            <iframe
              src={`${work.embedUrl}${work.embedUrl.includes("?") ? "&" : "?"}autoplay=1&rel=0&modestbranding=1`}
              title={work.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
        ) : (
          /* Instagram Reel — official blockquote embed */
          <InstagramReel postUrl={work.embedUrl} />
        )}
      </motion.div>
    </motion.div>
  );
}

/* ─ Desktop work card ────────────────────────────────────────────── */
function WorkCard({
  work,
  index,
  totalCards,
  scrollYProgress,
  onPlay,
}: {
  work: Work;
  index: number;
  totalCards: number;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
  onPlay: () => void;
}) {
  const center = index / (totalCards - 1);
  const half = 0.5 / (totalCards - 1);
  // For index 0 this start is negative; that's fine — useTransform clamps, so the
  // first card sits fully revealed at scroll 0 instead of stuck mid-reveal.
  const revealRange: [number, number] = [center - half, center];
  // Scroll-driven reveal: as the card pans toward centre, the thumbnail expands
  // on every axis via a clip-path inset that opens to full-bleed — weighted from
  // just-above-middle (top) and the left, with a touch on right/bottom so it
  // reads as a multi-axis expansion. Settles full by the time the card hits
  // centre, with a subtle scale.
  const imgScale = useTransform(scrollYProgress, revealRange, [1.04, 1.0]);
  const reveal = useTransform(scrollYProgress, revealRange, [0, 1]);
  const clipPath = useTransform(reveal, (p) => {
    const q = 1 - p; // 1 = clipped (start), 0 = open (centre)
    // Very light, close-in reveal: the cut only nudges in from each edge (top a
    // touch above middle) so the image barely settles into place.
    const top = (12 * q).toFixed(2);
    const right = (4 * q).toFixed(2);
    const bottom = (3 * q).toFixed(2);
    const left = (6 * q).toFixed(2);
    return `inset(${top}% ${right}% ${bottom}% ${left}%)`;
  });

  // Info-bar meta text (brand · year · sector).
  const infoTextStyle: CSSProperties = {
    fontFamily: 'var(--font-poppins, "Helvetica Neue"), sans-serif',
    fontStyle: "normal",
    fontWeight: 400,
    fontSize: "16px",
    lineHeight: "24px",
    color: "rgb(255, 255, 255)",
  };

  return (
    <div
      onClick={onPlay}
      className="relative flex h-full w-screen shrink-0 cursor-pointer flex-col overflow-hidden"
    >
      {/* Thumbnail */}
      <div className="relative min-h-0 flex-1 overflow-hidden bg-[#111]">
        <motion.img
          src={work.thumbnail}
          alt={work.title}
          style={{ scale: imgScale, clipPath, willChange: "clip-path, transform" }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Play button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-black/25 backdrop-blur-sm transition duration-300 hover:scale-110">
            <Play className="h-6 w-6 translate-x-0.5 fill-white text-white" />
          </div>
        </div>
      </div>

      {/* Info bar — tinted to match the thumbnail */}
      <div
        className="shrink-0 px-6 pb-6 pt-4 text-white md:px-10 md:pb-8 md:pt-5"
        style={{ backgroundColor: work.accent }}
      >
        {/* Meta row: brand (start) · year (centre) · industry (end), equal spacing */}
        <div className="flex items-center justify-between">
          <span style={infoTextStyle}>{work.brand}</span>
          <span style={infoTextStyle}>{work.year}</span>
          <span style={infoTextStyle}>{work.sector}</span>
        </div>
        {/* Heading row: title + arrow on the same line */}
        <div className="mt-2 flex items-end justify-between gap-4">
          <h3
            className="min-w-0"
            style={{
              fontFamily: 'var(--font-spartan, "Helvetica Neue"), sans-serif',
              fontStyle: "normal",
              fontWeight: 500,
              fontSize: "84px",
              lineHeight: "84px",
              color: "rgb(255, 255, 255)",
            }}
          >
            {work.title}
          </h3>
          {/* Arrow → work detail page (stops propagation so card click still opens modal) */}
          <Link
            href={`/work/${work.slug}`}
            onClick={(e) => e.stopPropagation()}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/30 transition hover:border-white"
          >
            <ArrowUpRight className="h-4 w-4 text-white" />
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ─ Mobile card ──────────────────────────────────────────────────── */
function MobileWorkCard({ work, onPlay }: { work: Work; onPlay: () => void }) {
  return (
    <div className="w-[72vw] max-w-[300px] shrink-0">
      <div
        onClick={onPlay}
        className="relative aspect-[4/3] cursor-pointer overflow-hidden rounded-xl bg-panel"
      >
        <img src={work.thumbnail} alt={work.title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/25">
            <Play className="h-5 w-5 translate-x-0.5 fill-white text-white" />
          </div>
        </div>
      </div>
      <div className="mt-2.5 flex items-center justify-between text-[10px] font-normal uppercase tracking-widest text-muted">
        <span>{work.brand}</span>
        <Link
          href={`/work/${work.slug}`}
          onClick={(e) => e.stopPropagation()}
          className="flex h-6 w-6 items-center justify-center rounded-full border border-border"
        >
          <ArrowUpRight className="h-3 w-3" />
        </Link>
        <span>{work.year}</span>
      </div>
      <h3 className="heading-card mt-1">{work.title}</h3>
    </div>
  );
}

/* ─ Section ──────────────────────────────────────────────────────── */
export default function NotableWorks() {
  const [playingWork, setPlayingWork] = useState<Work | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const sectionVisible = useRef(false);
  const totalCards = featuredWorks.length + 1;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const xPct = -((totalCards - 1) / totalCards) * 100;
  const x = useTransform(scrollYProgress, [0, 1], ["0%", `${xPct}%`]);

  const dispatchOverride = useCallback((transparent: boolean) => {
    if (!window.matchMedia("(min-width: 768px)").matches) return;
    window.dispatchEvent(
      new CustomEvent("atom-navbar-override", { detail: { transparent } })
    );
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      sectionVisible.current = entry.isIntersecting;
      if (!entry.isIntersecting) {
        dispatchOverride(false);
      } else {
        dispatchOverride(scrollYProgress.get() < 0.99);
      }
    }, { threshold: 0 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [dispatchOverride, scrollYProgress]);

  useEffect(() => {
    return scrollYProgress.on("change", (v) => {
      if (!sectionVisible.current) return;
      dispatchOverride(v < 0.99);
    });
  }, [scrollYProgress, dispatchOverride]);

  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = playingWork ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [playingWork]);

  return (
    <div ref={sectionRef}>
      {/* Section header */}
      <div className="border-b border-border px-5 py-8 md:px-10 md:py-10">
        <h2
          className="text-[34px] md:text-[60px]"
          style={{
            fontFamily: 'var(--font-spartan, "Helvetica Neue"), sans-serif',
            fontWeight: 400,
            lineHeight: 1.0,
            letterSpacing: "-0.025em",
            color: "var(--fg)",
          }}
        >
          Notable Works &amp; Campaigns
        </h2>
      </div>

      {/* ── MOBILE ───────────────────────────────────────────────── */}
      <div className="md:hidden">
        <div className="flex gap-4 overflow-x-auto px-5 pb-5 pt-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {featuredWorks.map((work) => (
            <MobileWorkCard key={work.slug} work={work} onPlay={() => setPlayingWork(work)} />
          ))}
          <Link
            href="/work"
            className="flex w-[55vw] max-w-[220px] shrink-0 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border p-5 text-center"
          >
            <ArrowUpRight className="h-5 w-5 text-muted" />
            <p className="text-sm font-normal">View All</p>
          </Link>
        </div>
        <div className="border-t border-border px-5 py-12 text-center">
          <p className="mx-auto max-w-md text-base leading-7 text-muted" style={{ fontFamily: 'var(--font-poppins, "Helvetica Neue"), sans-serif', fontWeight: 400 }}>
            These are not just projects, they are stories of our clients, our work, and the impact we made.{" "}
            <Link href="/work" className="text-[#c0392b] underline underline-offset-4">
              See More <ArrowUpRight className="inline h-4 w-4 align-middle" />
            </Link>
          </p>
        </div>
      </div>

      {/* ── DESKTOP: sticky horizontal pan ───────────────────────── */}
      <div
        ref={containerRef}
        style={{ height: `${totalCards * 100}vh` }}
        className="relative hidden md:block"
      >
        <div className="sticky top-0 h-screen overflow-hidden">
          <motion.div
            style={{ x, width: `${totalCards * 100}vw` }}
            className="flex h-full"
          >
            {featuredWorks.map((work, i) => (
              <WorkCard
                key={work.slug}
                work={work}
                index={i}
                totalCards={totalCards}
                scrollYProgress={scrollYProgress}
                onPlay={() => setPlayingWork(work)}
              />
            ))}
            {/* CTA card */}
            <div className="flex h-full w-screen shrink-0 flex-col items-start justify-center bg-bg px-10 md:px-16 lg:px-24">
              <p className="text-[11px] font-normal uppercase tracking-[0.3em] text-muted">Our Work</p>
              <h2 className="display-lg mt-5">Projects</h2>
              <p
                className="mt-8 max-w-4xl"
                style={{ fontFamily: 'var(--font-poppins, "Helvetica Neue"), sans-serif', fontWeight: 400, fontSize: "clamp(1.2rem, 2.5vw, 2.4rem)", lineHeight: 1.35, color: "var(--fg)" }}
              >
                These are not just projects, they are stories of our clients, our work, and the impact we made.{" "}
                <Link href="/work" className="text-[#c0392b] underline decoration-[#c0392b] underline-offset-4 transition-opacity hover:opacity-75">
                  See More <ArrowUpRight className="inline h-5 w-5 align-middle" />
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Video modal */}
      <AnimatePresence>
        {playingWork && (
          <VideoModal work={playingWork} onClose={() => setPlayingWork(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
