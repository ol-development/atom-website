"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

const HEADLINE =
  "We're a bunch of storytellers, strategists, filmmakers, and creative problem-solvers creating content that feels relevant, resonates deeply, and delivers results. Built for today's audiences. Designed for tomorrow's brands.";

function AnimatedChar({
  char,
  start,
  end,
  progress,
  isStatic,
}: {
  char: string;
  start: number;
  end: number;
  progress: MotionValue<number>;
  isStatic: boolean;
}) {
  const opacity = useTransform(progress, [start, end], [0.16, 1]);
  return (
    <motion.span style={{ opacity: isStatic ? 1 : opacity }} className="inline">
      {char}
    </motion.span>
  );
}

function AnimatedWord({
  word,
  wordStart,
  wordEnd,
  progress,
  isStatic,
}: {
  word: string;
  wordStart: number;
  wordEnd: number;
  progress: MotionValue<number>;
  isStatic: boolean;
}) {
  const chars = word.split("");
  const n = chars.length;

  return (
    <span style={{ display: "inline-block", whiteSpace: "nowrap", marginRight: "0.26em" }}>
      {chars.map((char, i) => {
        const s = wordStart + (i / n) * (wordEnd - wordStart);
        const e = wordStart + ((i + 1) / n) * (wordEnd - wordStart);
        return (
          <AnimatedChar
            key={i}
            char={char}
            start={s}
            end={e}
            progress={progress}
            isStatic={isStatic}
          />
        );
      })}
    </span>
  );
}

export default function HeadlineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isStatic, setIsStatic] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    setIsStatic(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsStatic(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end 70%"],
  });

  const words = HEADLINE.split(" ");
  const total = words.length;

  return (
    <section ref={sectionRef} className="section-pad border-b border-border">
      <h2
        style={{
          fontFamily: 'var(--font-spartan, "Helvetica Neue"), sans-serif',
          fontWeight: 400,
          fontSize: "clamp(1.35rem, 4.8vw, 60px)",
          lineHeight: 1.08,
          letterSpacing: "-0.025em",
          color: "var(--fg)",
        }}
      >
        {words.map((word, i) => (
          <AnimatedWord
            key={i}
            word={word}
            wordStart={i / total}
            wordEnd={(i + 1) / total}
            progress={scrollYProgress}
            isStatic={isStatic}
          />
        ))}
      </h2>
    </section>
  );
}
