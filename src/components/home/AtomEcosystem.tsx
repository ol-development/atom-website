"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  easeInOut,
  useInView,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { easeExpo } from "@/lib/animations";

const entities = [
  {
    name: "a-tom. Social",
    abbr: "AS",
    logo: "/logos/a-tom. social logo (2).png",
    description:
      "Where creator-led content, IPs, and distribution come together. We build and scale content that connects brands with audiences through creators, communities, and culture.",
  },
  {
    name: "a-tom. Intelligence",
    abbr: "AI",
    logo: null,
    description:
      "An AI-first creative content studio building content and IPs at scale with AI. From AI films and GenAI campaigns to innovative storytelling formats, we help brands create faster, smarter, and bigger.",
  },
  {
    name: "Chopshop Lab",
    abbr: "CL",
    logo: "/logos/chop-shop-cropped.png",
    description:
      "A video editing company built for today's content economy. Built for brands and creators that need content moving fast, we turn footage into sharp, platform-ready edits that grab attention and keep audiences hooked.",
  },
];

const headingStyle = {
  fontFamily: 'var(--font-spartan, "Helvetica Neue"), sans-serif',
  fontWeight: 400,
  lineHeight: 1.0,
  color: "var(--fg)",
} as const;

/* ── Card visual (shared) ─────────────────────────────────────────── */
/* flip (desktop): a 3D flip card. The front face is the logo covering the whole
   card; on hover the card flips on its Y axis to reveal the back face (name +
   description), and flips back when the pointer leaves. Mobile keeps the static
   layout with the logo and content on the same face (the earlier version). */
function CardBody({
  entity,
  flip = false,
  flipped = false,
}: {
  entity: (typeof entities)[0];
  flip?: boolean;
  flipped?: boolean;
}) {
  if (!flip) {
    return (
      <div className="absolute inset-0 overflow-hidden rounded-full bg-panel">
        {entity.logo ? (
          <img src={entity.logo} alt={entity.name} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-fg">
            <span className="text-[32px] font-normal text-bg">{entity.abbr}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="h-full" style={{ perspective: "1600px" }}>
      <motion.div
        className="relative h-full w-full"
        style={{ transformStyle: "preserve-3d" }}
        initial={false}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 1.15, ease: easeInOut }}
      >
        {/* Front — logo covers the full card */}
        <div
          className="absolute inset-0 overflow-hidden rounded-full bg-panel"
          style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
        >
          {entity.logo ? (
            <img src={entity.logo} alt={entity.name} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-fg">
              <span className="text-[32px] font-normal text-bg">{entity.abbr}</span>
            </div>
          )}
        </div>
        {/* Back — name + description, revealed after the flip */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-full bg-panel p-12 text-center"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <h3 className="heading-card">{entity.name}</h3>
          <p className="mt-2.5 text-sm leading-6 text-muted">{entity.description}</p>
        </div>
      </motion.div>
    </div>
  );
}

/* ── Header ────────────────────────────────────────────────────────── */
function Header({ inView }: { inView: boolean }) {
  return (
    <div>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.9, ease: easeExpo }}
        style={{
          ...headingStyle,
        }}
        className="whitespace-normal text-[34px] tracking-[-0.025em] md:whitespace-nowrap md:text-[60px]"
      >
        The a-tom. Ecosystem
      </motion.h2>
    </div>
  );
}

/* ── Scroll-driven conveyor card (desktop, 3-card version) ─────────── */
function ConveyorCard({
  entity,
  index,
  progress,
}: {
  entity: (typeof entities)[0];
  index: number;
  progress: MotionValue<number>;
}) {
  const isFirst = index === 0;

  // 3-card timing: cards enter one-by-one, all three visible mid-scroll, then exit one-by-one
  const enterStart = 0.07 + (index - 1) * 0.18;
  const enterEnd   = enterStart + 0.25;
  const exitStart  = 0.55 + index * 0.15;
  const exitEnd    = Math.min(exitStart + 0.22, 1);

  const yInput  = isFirst ? [0, exitStart, exitEnd] : [enterStart, enterEnd, exitStart, exitEnd];
  const yOutput = isFirst ? ["0%", "0%", "-120%"] : ["120%", "0%", "0%", "-120%"];

  const opInput  = isFirst
    ? [0, exitStart, exitEnd]
    : [enterStart, enterStart + 0.07, exitStart, exitEnd];
  const opOutput = isFirst ? [1, 1, 0] : [0, 1, 1, 0];

  const scInput  = isFirst ? [0, exitStart, exitEnd] : [enterStart, enterEnd, exitStart, exitEnd];
  const scOutput = isFirst ? [1, 1, 0.96] : [0.94, 1, 1, 0.96];

  const easeOpts = { ease: easeInOut };
  const y       = useTransform(progress, yInput, yOutput, easeOpts);
  const opacity = useTransform(progress, opInput, opOutput);
  const scale   = useTransform(progress, scInput, scOutput, easeOpts);

  // The card may flip only once it has fully arrived at its resting centre —
  // never mid-transition (entering up from below or exiting upward). We track
  // that "settled" window from the scroll progress and only allow a hover flip
  // inside it. Hover lives on this non-rotating wrapper, so the flip can't jitter.
  const [hovered, setHovered] = useState(false);
  const [settled, setSettled] = useState(isFirst);
  useEffect(() => {
    // Allow the flip a touch before the card has fully arrived and a touch after
    // it starts leaving — a small wobble (~10-15px) around the resting centre —
    // so a near-settled card still flips. ~0.009 of scroll progress ≈ that wobble
    // given the card's travel distance.
    const tol = 0.009;
    const update = (v: number) => {
      const inPlace = isFirst
        ? v < exitStart + tol
        : v >= enterEnd - tol && v < exitStart + tol;
      setSettled(inPlace);
    };
    update(progress.get());
    return progress.on("change", update);
  }, [progress, isFirst, enterEnd, exitStart]);

  return (
    <motion.div
      style={{ y, opacity, scale, width: "clamp(260px, 26vw, 380px)" }}
      className="relative h-full"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <CardBody entity={entity} flip flipped={settled && hovered} />
    </motion.div>
  );
}

/* ── Section ──────────────────────────────────────────────────────── */
export default function AtomEcosystem() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  const pinRef = useRef<HTMLDivElement>(null);
  const pinInView = useInView(pinRef, { once: true, margin: "-120px" });

  const mobileRef = useRef<HTMLDivElement>(null);
  const mobileInView = useInView(mobileRef, { once: true, margin: "-80px" });

  return (
    <>
      {/* ── Desktop (lg+): pinned conveyor ──────────────────────────── */}
      <section
        ref={trackRef}
        className="relative hidden border-b border-border lg:block"
        style={{ height: "420vh" }}
      >
        <div
          ref={pinRef}
          className="sticky top-0 flex h-screen flex-col justify-center gap-5 px-6 pb-8 pt-[78px] xl:px-10"
        >
          <Header inView={pinInView} />

          <div
            className="relative overflow-hidden"
            style={{ height: "clamp(260px, 26vw, 380px)" }}
          >
            <div className="grid h-full grid-cols-3 place-items-center gap-4">
              {entities.map((entity, i) => (
                <ConveyorCard
                  key={entity.name}
                  entity={entity}
                  index={i}
                  progress={scrollYProgress}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Mobile / tablet (<lg): staggered reveal grid ────────────── */}
      <section className="section-pad border-b border-border lg:hidden">
        <div ref={mobileRef}>
          <Header inView={mobileInView} />
        </div>

        <div className="mt-8 flex flex-col gap-3">
          {entities.map((entity, i) => (
            <motion.div
              key={entity.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: easeExpo, delay: i * 0.08 }}
              className="flex items-center gap-4 rounded-2xl bg-panel p-5"
            >
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full">
                {entity.logo ? (
                  <img src={entity.logo} alt={entity.name} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-fg">
                    <span className="text-lg font-normal text-bg">{entity.abbr}</span>
                  </div>
                )}
              </div>
              <div className="flex-1">
                <p className="text-sm font-normal text-fg">{entity.name}</p>
                <p className="mt-1 text-sm leading-6 text-muted">{entity.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
