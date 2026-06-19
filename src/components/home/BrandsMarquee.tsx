import LogoMarquee from "@/components/ui/LogoMarquee";

export default function BrandsMarquee() {
  return (
    <section className="bg-bg">
      <div className="flex flex-col md:flex-row md:items-stretch">
        {/* Static label */}
        <div className="flex shrink-0 items-center px-5 py-5 md:px-8 md:py-8">
          <p
            style={{
              fontFamily: 'var(--font-poppins, "Helvetica Neue"), sans-serif',
              fontWeight: 400,
              fontSize: "clamp(16px, 2.2vw, 24px)",
              lineHeight: 1.4,
              color: "var(--muted)",
              whiteSpace: "nowrap",
            }}
          >
            Brands we&apos;ve
            <br className="hidden md:block" />
            <span className="md:hidden"> </span>
            worked with.
          </p>
        </div>

        {/* Two-row marquee */}
        <div className="relative min-w-0 flex-1 overflow-hidden py-5 md:py-8">
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-8 bg-gradient-to-r from-bg to-transparent md:w-16" />
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-8 bg-gradient-to-l from-bg to-transparent md:w-16" />
          <LogoMarquee />
        </div>
      </div>
    </section>
  );
}
