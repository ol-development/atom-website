"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { easeExpo } from "@/lib/animations";

const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/atomcontent.studio/",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/a-tomcontentstudio/",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@atomcontent.studio",
    path: "M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/919121601070",
    path: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.125.557 4.126 1.533 5.861L.057 23.926l6.226-1.453A11.953 11.953 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.852 0-3.585-.504-5.072-1.381l-.363-.214-3.765.879.947-3.661-.236-.378A9.953 9.953 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z",
  },
];

const inputCls =
  "w-full rounded border border-border bg-bg px-4 py-3.5 text-sm text-fg outline-none transition focus:border-fg placeholder:text-muted";
const selectCls =
  "w-full appearance-none rounded border border-border bg-bg px-4 py-3.5 text-sm text-fg outline-none transition focus:border-fg cursor-pointer";

export default function ContactCTA() {
  const [step, setStep] = useState<1 | 2>(1);
  const [sent, setSent] = useState(false);

  const [s1, setS1] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
    purpose: "",
  });
  const [s2, setS2] = useState({
    contentType: "",
    budget: "",
    timeline: "",
    source: "",
  });

  const upS1 = (k: keyof typeof s1) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setS1((p) => ({ ...p, [k]: e.target.value }));
  const upS2 = (k: keyof typeof s2) => (e: React.ChangeEvent<HTMLSelectElement>) =>
    setS2((p) => ({ ...p, [k]: e.target.value }));

  return (
    <section className="border-b border-border px-5 py-16 md:px-10 md:py-24">
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.9, ease: easeExpo }}
        className="display-lg"
      >
        Work with Us
      </motion.h2>

      <div className="mt-12 grid w-full gap-12 md:grid-cols-2 md:gap-12 lg:gap-16">
        {/* Left: contact info card */}
        <motion.aside
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: easeExpo, delay: 0.1 }}
          className="order-2 flex flex-col overflow-hidden rounded-2xl bg-panel md:order-1"
        >
          <div className="flex-shrink-0 p-7">
            <p className="text-xs font-normal uppercase tracking-widest text-muted">Contact Us</p>

            <div className="mt-5 flex flex-col gap-4">
              <div>
                <p className="text-[11px] font-normal uppercase tracking-wider text-muted">Phone</p>
                <a
                  href="tel:+919121601070"
                  className="mt-1 block text-base font-normal transition hover:text-muted"
                >
                  +91 91216 01070
                </a>
              </div>
              <div>
                <p className="text-[11px] font-normal uppercase tracking-wider text-muted">Email</p>
                <a
                  href="mailto:hello@atomcontent.in"
                  className="mt-1 block text-base font-normal transition hover:text-muted"
                >
                  hello@atomcontent.in
                </a>
              </div>
            </div>

            <div className="mt-7 flex items-center gap-3 border-t border-border pt-6">
              {socials.map(({ label, href, path }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border transition hover:border-fg"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-fg">
                    <path d={path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="mx-5 mb-5 min-h-[160px] flex-1 overflow-hidden rounded-xl">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80"
              alt="Creative team at work"
              className="h-full w-full object-cover"
            />
          </div>
        </motion.aside>

        {/* Right: two-step form */}
        <div className="order-1 md:order-2">
          {/* Step indicator */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: easeExpo, delay: 0.1 }}
            className="flex items-center gap-3"
          >
            <span
              className={`h-1.5 w-8 rounded-full transition-colors duration-500 ${step >= 1 ? "bg-fg" : "bg-border"}`}
            />
            <span
              className={`h-1.5 w-8 rounded-full transition-colors duration-500 ${step >= 2 ? "bg-fg" : "bg-border"}`}
            />
            <span className="ml-1 text-xs font-normal text-muted">
              {sent ? "Done" : `${step} / 2`}
            </span>
          </motion.div>

          {/* Sliding form container */}
          <div className="mt-6 overflow-hidden">
            <motion.div
              animate={{ x: step === 1 ? "0%" : "-100%" }}
              transition={{ duration: 0.65, ease: easeExpo }}
              className="flex"
            >
              {/* ── Step 1 ── */}
              <div className="w-full shrink-0 pr-8">
                <p className="text-base font-normal leading-none">
                  First things first, glad to have you here!
                </p>
                <p className="mt-3 text-sm leading-7 text-muted">
                  Every great project starts with a conversation. Consider this ours.
                  Think of this less as a form but more as an icebreaker so we can
                  show up better prepared.
                </p>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setStep(2);
                  }}
                  className="mt-7 flex flex-col gap-4"
                >
                  <input
                    required
                    type="text"
                    placeholder="Name*"
                    value={s1.name}
                    onChange={upS1("name")}
                    className={inputCls}
                  />
                  <input
                    required
                    type="tel"
                    placeholder="Phone Number*"
                    value={s1.phone}
                    onChange={upS1("phone")}
                    className={inputCls}
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email ID*"
                    value={s1.email}
                    onChange={upS1("email")}
                    className={inputCls}
                  />
                  <input
                    required
                    type="text"
                    placeholder="Company Name*"
                    value={s1.company}
                    onChange={upS1("company")}
                    className={inputCls}
                  />
                  <textarea
                    required
                    rows={3}
                    placeholder="What brings you here?* (Purpose of Reaching Out)"
                    value={s1.purpose}
                    onChange={upS1("purpose")}
                    className={`${inputCls} resize-none`}
                  />
                  <button
                    type="submit"
                    className="mt-2 flex items-center gap-2 self-start rounded bg-fg px-6 py-4 text-sm font-normal text-bg transition hover:opacity-85"
                  >
                    Continue
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-current">
                      <path d="M8 0l-1.4 1.4 5.1 5.1H0v2h11.7l-5.1 5.1L8 15l8-8-8-7z" />
                    </svg>
                  </button>
                </form>
              </div>

              {/* ── Step 2 ── */}
              <div className="w-full shrink-0 pl-8">
                {sent ? (
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded border border-border p-8"
                  >
                    <p className="text-2xl font-normal">Thank you!</p>
                    <p className="mt-2 text-muted">
                      We&apos;ll be in touch within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <>
                    <p className="text-sm leading-7 text-muted">
                      A couple more details and we&apos;re good to go.
                    </p>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        setSent(true);
                      }}
                      className="mt-7 flex flex-col gap-4"
                    >
                      <div className="relative">
                        <select
                          required
                          value={s2.contentType}
                          onChange={upS2("contentType")}
                          className={selectCls}
                        >
                          <option value="" disabled>
                            What type of content do you need?*
                          </option>
                          <option>Ad Film</option>
                          <option>Brand Film</option>
                          <option>Social Media Content</option>
                          <option>Influencer Campaign</option>
                          <option>Corporate Film</option>
                          <option>TVC / DVC</option>
                          <option>Event Coverage</option>
                          <option>Other</option>
                        </select>
                        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted">
                          ↓
                        </span>
                      </div>

                      <div className="relative">
                        <select
                          required
                          value={s2.budget}
                          onChange={upS2("budget")}
                          className={selectCls}
                        >
                          <option value="" disabled>
                            Estimated budget?*
                          </option>
                          <option>Under ₹1L</option>
                          <option>₹1L – ₹5L</option>
                          <option>₹5L – ₹20L</option>
                          <option>₹20L+</option>
                          <option>Let&apos;s discuss</option>
                        </select>
                        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted">
                          ↓
                        </span>
                      </div>

                      <div className="relative">
                        <select
                          required
                          value={s2.timeline}
                          onChange={upS2("timeline")}
                          className={selectCls}
                        >
                          <option value="" disabled>
                            When are you looking to start?*
                          </option>
                          <option>ASAP</option>
                          <option>Within a month</option>
                          <option>1 – 3 months</option>
                          <option>Planning ahead</option>
                        </select>
                        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted">
                          ↓
                        </span>
                      </div>

                      <div className="relative">
                        <select
                          required
                          value={s2.source}
                          onChange={upS2("source")}
                          className={selectCls}
                        >
                          <option value="" disabled>
                            How did you find us?*
                          </option>
                          <option>Instagram</option>
                          <option>LinkedIn</option>
                          <option>YouTube</option>
                          <option>Google</option>
                          <option>Referral</option>
                          <option>Other</option>
                        </select>
                        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted">
                          ↓
                        </span>
                      </div>

                      <button
                        type="submit"
                        className="mt-2 rounded bg-fg px-6 py-4 text-sm font-normal text-bg transition hover:opacity-85"
                      >
                        Submit
                      </button>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
