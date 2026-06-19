"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { easeExpo } from "@/lib/animations";
import { Volume2, VolumeX } from "lucide-react";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    v.muted = true;
    void v.play().catch(() => {});

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(v);

    return () => { io.disconnect(); };
  }, []);

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    const newMuted = !muted;
    v.muted = newMuted;
    if (!newMuted) v.volume = 1;
    setMuted(newMuted);
  };

  return (
    // Mobile/tablet: section = navbar(68px) + 16:9 video below it; video offset top-[68px].
    // Desktop: full h-screen, video fills entire section behind the transparent navbar.
    <section className="relative w-full overflow-hidden bg-black h-[calc(56.25vw+68px)] lg:h-screen">
      <video
        ref={videoRef}
        src="/file.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="absolute bottom-0 left-0 right-0 top-[68px] w-full object-cover lg:inset-0 lg:top-0"
      />

      {/* Vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_50%_50%,transparent_50%,rgba(0,0,0,0.18))]" />

      {/* Mute toggle — bottom-right corner on mobile, full label row on desktop */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: easeExpo, delay: 0.5 }}
        className="absolute bottom-3 right-3 flex items-center gap-4 lg:bottom-12 lg:left-10 lg:right-10 lg:justify-between"
      >
        <p className="hidden text-[11px] font-normal uppercase tracking-[0.3em] text-white/70 lg:block">
          Hyderabad · India
        </p>

        <div className="flex items-center gap-3">
          <p className="hidden text-[11px] font-normal uppercase tracking-[0.3em] text-white/70 lg:block">
            Creative Studio
          </p>
          <button
            onClick={toggleMute}
            aria-label={muted ? "Unmute video" : "Mute video"}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-black/50 text-white backdrop-blur-sm transition-all hover:bg-black/70 active:scale-95 lg:h-9 lg:w-9"
          >
            {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>
        </div>
      </motion.div>
    </section>
  );
}
