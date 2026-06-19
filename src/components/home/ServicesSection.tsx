"use client";

const services = [
  {
    num: "01",
    slug: "brand-films",
    title: "Brand Films",
    description:
      "Cinematic productions that define your brand's identity and voice. From scripting and storyboarding through full production and post, we deliver broadcast-ready films that give your brand a presence audiences remember.",
    image:
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1400&q=80",
    features: [
      "Concept & Strategy",
      "Scripting & Storyboarding",
      "Full Production Crew",
      "Colour Grading",
      "Sound Design & Mix",
      "Distribution & Delivery",
    ],
  },
  {
    num: "02",
    slug: "social-media",
    title: "Social Media Content",
    description:
      "Platform-native, scroll-stopping short-form video engineered for Instagram Reels, YouTube Shorts, and TikTok. Built for the algorithm, designed for real humans. Batch production at speed and scale.",
    image:
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1400&q=80",
    features: [
      "Platform Strategy",
      "Scripting & Shotlisting",
      "Batch Production",
      "Hook Optimisation",
      "Caption & Metadata",
      "Analytics Review",
    ],
  },
  {
    num: "03",
    slug: "ugc",
    title: "UGC & Creator Content",
    description:
      "Authentic, creator-led content that builds trust at scale. We source, brief, and produce UGC campaigns that convert, combining platform credibility with brand-level quality control.",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1400&q=80",
    features: [
      "Creator Sourcing & Vetting",
      "Brief Writing",
      "Production Oversight",
      "Quality Control",
      "Platform Delivery",
      "Performance Tracking",
    ],
  },
  {
    num: "04",
    slug: "documentary",
    title: "Documentary & Long-form",
    description:
      "In-depth brand stories, founder narratives, and mini-documentary series that build lasting audience affinity. Perfect for brands with a mission that deserves more than 30 seconds.",
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1400&q=80",
    features: [
      "Research & Pre-production",
      "Interview Direction",
      "B-roll Production",
      "Series Editing",
      "OTT Distribution",
      "Archival Research",
    ],
  },
  {
    num: "05",
    slug: "post-production",
    title: "Post-Production",
    description:
      "Transform raw footage into polished, broadcast-ready content. Our in-house post team handles colour grading, motion graphics, sound design, and editing to the highest standard.",
    image:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1400&q=80",
    features: [
      "Offline Editing",
      "Colour Grading",
      "Motion Graphics",
      "Sound Design & Mix",
      "VFX Compositing",
      "Final Delivery",
    ],
  },
  {
    num: "06",
    slug: "content-strategy",
    title: "Content Strategy",
    description:
      "Data-driven content planning that maps every video to a business outcome. We build editorial calendars, platform playbooks, and distribution strategies that make your content work harder.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=80",
    features: [
      "Audience Research",
      "Content Calendar",
      "Platform Playbooks",
      "Editorial Briefs",
      "Analytics & Reporting",
      "Quarterly Reviews",
    ],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="border-b border-border bg-bg">
      <div className="px-5 pb-8 pt-16 md:px-10 md:pb-10">
        <h2
          className="max-w-5xl font-normal text-[34px] md:text-[60px]"
          style={{
            fontFamily: 'var(--font-spartan, "Helvetica Neue"), sans-serif',
            fontWeight: 400,
            lineHeight: 1.0,
            letterSpacing: "-0.025em",
            color: "var(--fg)",
          }}
        >
          Services We Offer
        </h2>
      </div>

      <div className="flex w-full flex-col md:h-[840vh] md:justify-between">
        {services.map((service, i) => (
          <article
            key={service.slug}
            className="bg-bg md:sticky md:top-[68px]"
          >
            <div className="h-px w-full bg-fg/20" />

            <div className="grid grid-cols-12 gap-4 px-5 pb-12 pt-6 md:gap-6 md:px-10 md:pb-20 md:pt-8">
              <div className="col-span-4 hidden flex-col gap-8 md:flex xl:col-span-3">
                <span
                  className="tracking-tight"
                  style={{
                    fontFamily: 'var(--font-spartan, "Helvetica Neue"), sans-serif',
                    fontWeight: 400,
                    fontSize: "clamp(2.8rem, 5vw, 4rem)",
                    color: "var(--fg)",
                  }}
                >
                  {service.num}
                </span>

                <ul className="flex flex-col gap-2">
                  {services.map((s, j) => (
                    <li
                      key={s.slug}
                      className="text-[11px] tracking-widest transition-opacity duration-300"
                      style={{ opacity: j === i ? 1 : 0.2 }}
                    >
                      {s.title}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-12 md:col-span-8 xl:col-span-9">
                <h3
                  className="display-md max-w-2xl"
                >
                  <span className="pr-2 md:hidden">{service.num}</span>
                  {service.title}
                </h3>

                <p className="mt-5 max-w-lg text-sm leading-7 text-muted lg:text-base">
                  {service.description}
                </p>

                <div className="mt-10 grid gap-8 xl:grid-cols-5">
                  <div className="h-[260px] overflow-hidden xl:col-span-3 xl:h-[380px]">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover transition duration-700 hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-col xl:col-span-2">
                    <ul className="flex-1">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="hidden border-t border-fg/15 py-2.5 text-[11px] tracking-widest text-muted lg:block"
                        >
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
