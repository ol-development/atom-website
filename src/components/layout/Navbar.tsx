"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { easeExpo } from "@/lib/animations";

const menuLinks: [string, string][] = [
  ["Home", "/"],
  ["Our Work", "/work"],
  ["Careers", "/career"],
  ["Insights", "/news"],
];

const socialLinks: [string, string, string][] = [
  [
    "Instagram",
    "https://www.instagram.com/atomcontent.studio/",
    "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
  ],
  [
    "LinkedIn",
    "https://www.linkedin.com/company/a-tomcontentstudio/",
    "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  ],
  [
    "YouTube",
    "https://www.youtube.com/@atomcontent.studio",
    "M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  ],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [overrideTransparent, setOverrideTransparent] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  /* Transparent when: home page + not scrolled + menu closed,
     OR when a full-bleed video section (NotableWorks) requests it */
  const transparent = isHome && !open && (!scrolled || overrideTransparent);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handler = (e: Event) => {
      setOverrideTransparent((e as CustomEvent<{ transparent: boolean }>).detail.transparent);
    };
    window.addEventListener("atom-navbar-override", handler);
    return () => window.removeEventListener("atom-navbar-override", handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <nav
        className={`fixed inset-x-0 top-0 z-50 h-[68px] transition-all duration-500 ${
          transparent
            ? "border-b border-transparent bg-transparent"
            : "border-b border-border bg-bg shadow-[0_1px_0_0_var(--border)]"
        }`}
      >
        <div className="flex h-full items-center justify-between px-5 md:px-10">
          {/* Logo */}
          <Link href="/" onClick={() => setOpen(false)} className="relative z-10 block h-6 w-[72px] shrink-0 md:h-8 md:w-[96px] lg:h-9 lg:w-[108px]">
            {/* White logo: over video (transparent) or dark mode */}
            <img
              src="/logos/atom-white-crop.png"
              alt="a-tom."
              className={`absolute inset-0 h-full w-full object-contain object-left transition-opacity duration-500 ${
                transparent ? "opacity-100" : "opacity-0 dark:opacity-100"
              }`}
            />
            {/* Black logo: light mode when not transparent */}
            <img
              src="/logos/atom-black-crop.png"
              alt="a-tom."
              className={`absolute inset-0 h-full w-full object-contain object-left transition-opacity duration-500 dark:opacity-0 ${
                transparent ? "opacity-0" : "opacity-100"
              }`}
            />
          </Link>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Hamburger */}
            <button
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
              className="relative flex h-8 w-8 flex-col items-center justify-center gap-[6px] md:h-9 md:w-9"
            >
              {(["top", "mid", "bot"] as const).map((pos) => (
                <motion.span
                  key={pos}
                  className={`block h-[1.5px] w-5 origin-center transition-colors duration-500 md:w-6 ${
                    transparent ? "bg-white" : "bg-fg"
                  }`}
                  animate={
                    pos === "top"
                      ? open ? { rotate: 45, y: 7.5 } : { rotate: 0, y: 0 }
                      : pos === "mid"
                      ? open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }
                      : open ? { rotate: -45, y: -7.5 } : { rotate: 0, y: 0 }
                  }
                  transition={{ duration: pos === "mid" ? 0.25 : 0.4, ease: easeExpo }}
                />
              ))}
            </button>
          </div>
        </div>
      </nav>

      {/* Right-side drawer */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-40 bg-black/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              onClick={() => setOpen(false)}
            />

            {/* Drawer panel */}
            <motion.div
              className="fixed inset-y-0 right-0 z-40 flex w-[min(320px,82vw)] flex-col overflow-y-auto border-l border-border bg-bg px-8 pb-10 pt-24 text-fg"
              initial={{ x: "100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.55, ease: easeExpo }}
            >
              {/* Page links */}
              <nav className="flex flex-col gap-1">
                {menuLinks.map(([label, href], i) => {
                  const active = pathname === href;
                  return (
                    <motion.div
                      key={href}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.12 + i * 0.06, duration: 0.45, ease: easeExpo }}
                    >
                      <Link
                        href={href}
                        onClick={() => setOpen(false)}
                        style={{ fontFamily: 'var(--font-poppins, "Helvetica Neue"), sans-serif', fontWeight: 400 }}
                        className={`block py-2.5 text-[1.75rem] leading-tight tracking-[-0.02em] transition-opacity duration-300 hover:opacity-100 ${
                          active ? "opacity-100" : "opacity-40"
                        }`}
                      >
                        {label}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Contact details + socials */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.4, ease: easeExpo }}
                className="mt-auto flex flex-col gap-2 border-t border-border pt-7"
              >
                <a
                  href="mailto:hello@atomcontent.in"
                  className="text-sm font-normal text-muted transition-opacity hover:opacity-60"
                >
                  hello@atomcontent.in
                </a>
                <a
                  href="tel:+919121601070"
                  className="text-sm font-normal text-muted transition-opacity hover:opacity-100"
                >
                  +91 91216 01070
                </a>

                <div className="mt-4 flex items-center gap-3">
                  {socialLinks.map(([label, href, path]) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-fg transition hover:border-fg hover:bg-fg hover:text-bg"
                    >
                      <svg viewBox="0 0 24 24" className="h-[16px] w-[16px] fill-current">
                        <path d={path} />
                      </svg>
                    </a>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
