import Link from "next/link";

const cols = [
  {
    label: "Sitemap",
    links: [
      { label: "Our Work", href: "/work" },
      { label: "Insights", href: "/news" },
    ],
  },
  {
    label: "Studio",
    links: [
      { label: "Join Us", href: "/career" },
    ],
  },
  {
    label: "Social",
    links: [
      { label: "Instagram", href: "https://www.instagram.com/atomcontent.studio/", external: true },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/a-tomcontentstudio/", external: true },
      { label: "YouTube", href: "https://www.youtube.com/@atomcontent.studio", external: true },
      { label: "WhatsApp", href: "https://wa.me/919121601070", external: true },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border px-5 pb-8 pt-14 md:px-10">
      {/* Nav columns */}
      <div className="grid gap-10 text-center sm:grid-cols-3 sm:text-left">
        {cols.map(({ label, links }) => (
          <div key={label}>
            <p className="text-xs font-normal uppercase tracking-widest text-muted">
              {label}
            </p>
            <nav className="mt-4 flex flex-col items-center gap-2.5 sm:items-start">
              {links.map(({ label: lbl, href, ...rest }) =>
                ("external" in rest && rest.external) ? (
                  <a
                    key={lbl}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-fit text-sm font-normal transition-colors hover:text-muted"
                  >
                    {lbl}
                  </a>
                ) : (
                  <Link
                    key={lbl}
                    href={href}
                    className="w-fit text-sm font-normal transition-colors hover:text-muted"
                  >
                    {lbl}
                  </Link>
                )
              )}
            </nav>
          </div>
        ))}
      </div>

      {/* Large logo + legal */}
      <div className="mt-14 flex flex-col items-center gap-4 md:flex-row md:items-end md:justify-between">
        {/* Theme-aware logo: black in light mode, white in dark mode */}
        <div style={{ height: "clamp(2.5rem, 8vw, 6rem)" }}>
          <img
            src="/logos/atom-black-crop.png"
            alt="a-tom."
            className="block h-full w-auto object-contain object-left dark:hidden"
          />
          <img
            src="/logos/atom-white-crop.png"
            alt="a-tom."
            className="hidden h-full w-auto object-contain object-left dark:block"
          />
        </div>

        <div className="flex flex-col items-center gap-2 pb-1 text-xs text-muted md:items-end">
          <div className="flex gap-5">
            <Link href="/privacy" className="transition hover:text-fg">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-fg">
              Terms &amp; Conditions
            </Link>
          </div>
          <p>© a-tom. Content 2026. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
