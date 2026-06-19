"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import ContactCTA from "@/components/home/ContactCTA";
import LogoMarquee from "@/components/ui/LogoMarquee";
import { easeExpo } from "@/lib/animations";

/* ─ About a-tom. body copy ────────────────────────────────────────── */
const story = [
  "We're a content-first creative studio that sits right between an agency and a production house, being a mix of both. From the first brief to the final frame, we handle it all — ideation, conceptualization, scripting, execution, post-production, distribution, and your brand's social media.",
  "We work with brands, startups, and creative teams across India and beyond, making work that feels fresh, meaningful, and built for today.",
  "We've worked with brands across healthcare, real estate, travel, and entertainment — from Zomato, Medanta, and Sattva to Abhibus and Amazon Prime Video, along with many other pan-Indian and growing global entities.",
  "At the end of the day, we just want to do good work. Work that resonates, work that lasts. Turns out, the industry recognized us for CSR, Best Storytelling, and as Rising Stars of the Year at the afaqs! Foxglove Awards nationally.",
];

/* ─ Apoorv role cards (full-image stacking deck) ─────────────────── */
const apoorvCards = [
  { role: "Creative Director", image: "/apoorv/C1127T01.JPG" },
  { role: "Creative Entrepreneur", image: "/apoorv/IMG_0104.JPG" },
  { role: "Filmmaker", image: "/apoorv/IMG-20260428-WA0018.jpeg" },
];

/* ─ Single stacking card (full image + role label) ───────────────── */
function StackCard({
  card,
  index,
  total,
  progress,
}: {
  card: (typeof apoorvCards)[0];
  index: number;
  total: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const seg = 1 / total;
  const start = index * seg;
  const settle = start + seg * 0.6;
  const next = settle + seg;

  const x = useTransform(
    progress,
    [start, settle, next],
    index === 0 ? ["0%", "0%", "-4%"] : ["108%", "0%", "-4%"]
  );
  const scale = useTransform(
    progress,
    [start, settle, next],
    index === 0 ? [1, 1, 0.94] : [1.06, 1, 0.94]
  );
  const y = useTransform(progress, [settle, next], ["0%", "-3%"]);

  return (
    <motion.div
      style={{ x, scale, y, zIndex: index }}
      className="absolute inset-0 overflow-hidden rounded-2xl bg-panel shadow-[0_20px_60px_rgba(0,0,0,0.18)]"
    >
      <img
        src={card.image}
        alt={`Apoorv — ${card.role}`}
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-8 md:p-10">
        <p className="text-[11px] font-normal uppercase tracking-[0.3em] text-white/60">
          The Founder
        </p>
        <p className="mt-2 text-2xl font-normal text-white md:text-3xl">{card.role}</p>
      </div>
    </motion.div>
  );
}

/* ─ Page ─────────────────────────────────────────────────────────── */
export default function AboutPage() {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  return (
    <>
      {/* Hero */}
      <section className="px-[clamp(1.25rem,4vw,4rem)] pb-10 pt-28 md:pb-14">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easeExpo }}
          className="text-[83px] font-normal leading-[0.93] tracking-[-0.025em] text-fg max-md:text-[length:clamp(2.8rem,16vw,83px)]"
        >
          About a-tom.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: easeExpo, delay: 0.1 }}
          className="mt-8 text-[40px] font-normal leading-[1.1] tracking-[-0.015em] text-fg max-md:text-[length:clamp(1.6rem,6vw,40px)]"
        >
          We&apos;re a bunch of passionate, slightly misfit creatives who turn
          ideas into stories people actually give a damn about.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easeExpo, delay: 0.25 }}
          className="mt-12 grid gap-6 text-base leading-8 text-muted md:grid-cols-2 md:gap-14"
        >
          <div className="flex flex-col gap-6">
            {story.slice(0, 2).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="flex flex-col gap-6">
            {story.slice(2).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Niche statement */}
      <section className="px-[clamp(1.25rem,4vw,4rem)] py-10 md:py-14">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: easeExpo }}
          className="heading-copy"
        >
          And our niche? Creating Content that Moves&hellip; Quite Literally.
        </motion.h2>
      </section>

      {/* Meet The Founder */}
      <section className="px-[clamp(1.25rem,4vw,4rem)] pb-0 pt-10 md:pt-14">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: easeExpo }}
          className="text-[11px] font-normal uppercase tracking-[0.3em] text-muted"
        >
          The Founder
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: easeExpo, delay: 0.05 }}
          className="display-lg mt-5"
        >
          Meet The Founder
        </motion.h2>
      </section>

      {/* Stacking founder images */}
      <div
        ref={stackRef}
        style={{ height: `${apoorvCards.length * 100}vh` }}
        className="relative"
      >
        <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden px-3 pt-[68px] md:px-6">
          <div className="relative h-[calc(100vh-92px)] w-full max-w-6xl">
            {apoorvCards.map((card, i) => (
              <StackCard
                key={card.role}
                card={card}
                index={i}
                total={apoorvCards.length}
                progress={scrollYProgress}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Founder bio (after the stack) */}
      <section className="px-[clamp(1.25rem,4vw,4rem)] pb-6 pt-10 md:pb-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: easeExpo }}
          className="grid gap-6 text-base leading-8 text-muted md:grid-cols-2 md:gap-14"
        >
          <p>
            Apoorv is a creative entrepreneur and director who doesn&apos;t just
            ideate - he builds. With a rare blend of vision and execution, he has
            a knack for turning bold, unconventional ideas into work that
            genuinely resonates with people.
          </p>
          <p>
            In just three years, Apoorv has grown a-tom. content studio from a single
            creative vision into a multifaceted ecosystem where passion meets
            purpose. It&apos;s a space where boundaries are challenged, stereotypes
            are broken, and the work consistently speaks for itself.
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: easeExpo, delay: 0.1 }}
          className="mt-10 max-w-none text-xl font-normal leading-snug tracking-[-0.01em] text-fg md:whitespace-nowrap md:text-[28px]"
        >
          His guiding principle is as honest as it gets: &ldquo;If it&apos;s not
          relatable, it&apos;s not going to work.&rdquo;
        </motion.p>
      </section>

      {/* Team behind atom */}
      <section className="section-pad pt-0">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: easeExpo }}
          className="text-[11px] font-normal uppercase tracking-[0.3em] text-muted"
        >
          Our People
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: easeExpo, delay: 0.05 }}
          className="display-lg mt-5"
        >
          Team behind a-tom.
        </motion.h2>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 md:gap-4">
          {[
            { src: "/apoorv/Group_picture.jpeg", alt: "a-tom. team" },
            { src: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&auto=format&fit=crop&q=80", alt: "Team at work" },
            { src: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&auto=format&fit=crop&q=80", alt: "Creative session" },
            { src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&auto=format&fit=crop&q=80", alt: "Team meeting" },
            { src: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&auto=format&fit=crop&q=80", alt: "Studio work" },
            { src: "https://images.unsplash.com/photo-1539701938214-0d9736e1c16b?w=800&auto=format&fit=crop&q=80", alt: "Team behind the camera" },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: easeExpo, delay: i * 0.07 }}
              className="aspect-[4/3] overflow-hidden rounded-xl"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="h-full w-full object-cover transition duration-500 hover:scale-105"
              />
            </motion.div>
          ))}
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
