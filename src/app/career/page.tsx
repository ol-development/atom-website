"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { easeExpo } from "@/lib/animations";

const inputCls =
  "w-full rounded border border-border bg-bg px-4 py-3.5 text-sm text-fg outline-none transition focus:border-fg placeholder:text-muted";

export default function CareersPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
    portfolio: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const update =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((p) => ({ ...p, [k]: e.target.value }));

  return (
    <section className="px-5 pb-24 pt-28 md:px-10">
      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: easeExpo }}
        className="display-lg"
      >
        Join our team
      </motion.h1>

      <div className="mt-12 grid w-full gap-12 md:grid-cols-2 md:gap-12 lg:gap-16">
        {/* Left: info card */}
        <motion.aside
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easeExpo, delay: 0.1 }}
          className="order-2 flex flex-col self-start rounded-2xl bg-panel md:order-1"
        >
          <div className="p-7">
            <p className="text-xs font-normal uppercase tracking-widest text-muted">
              Why Us?
            </p>

            <p className="mt-5 text-base font-normal leading-8">
              a-tom. HQ isn&apos;t your typical office.
            </p>
            <p className="mt-3 text-sm leading-7 text-muted">
              We turned a café into our workspace because great ideas don&apos;t
              thrive in corporate cubicles.
            </p>
            <p className="mt-4 text-sm leading-7 text-muted">
              We&apos;re building a culture where creativity, ownership, and
              learning matter more than clocking in and out. You&apos;ll work
              alongside creators, strategists, editors, and builders who care
              about making things people actually want to watch, share, and talk
              about.
            </p>
            <p className="mt-4 text-sm leading-7 text-muted">
              If you&apos;re looking for more than just a job — a place to grow,
              experiment, and find your creative voice — you&apos;ll fit right in.
            </p>

            <div className="mt-7 border-t border-border pt-6">
              <div className="flex items-center gap-3">
                {/* WhatsApp */}
                <a
                  href="https://wa.me/918712492140"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border transition hover:border-fg"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-fg">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.557 4.126 1.533 5.861L.057 23.926l6.226-1.453A11.953 11.953 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.852 0-3.585-.504-5.072-1.381l-.363-.214-3.765.879.947-3.661-.236-.378A9.953 9.953 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                  </svg>
                </a>

                {/* Email */}
                <a
                  href="mailto:Hr@atomcontent.in"
                  aria-label="Email"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border transition hover:border-fg"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-fg">
                    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </motion.aside>

        {/* Right: application form */}
        <div className="order-1 md:order-2">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeExpo, delay: 0.15 }}
            className="text-base leading-8 text-muted"
          >
            Drop your details below and we&apos;ll be in touch.
          </motion.p>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-10 rounded border border-border p-8"
            >
              <p className="text-2xl font-normal">Thank you!</p>
              <p className="mt-2 text-muted">
                We&apos;ve got your application and will be in touch within 3
                business days.
              </p>
            </motion.div>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easeExpo, delay: 0.25 }}
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="mt-8 flex flex-col gap-4"
            >
              <input
                required
                type="text"
                placeholder="What should we call you?*"
                value={form.name}
                onChange={update("name")}
                className={inputCls}
              />
              <input
                required
                type="email"
                placeholder="How can we reach you? (Email)*"
                value={form.email}
                onChange={update("email")}
                className={inputCls}
              />
              <input
                required
                type="tel"
                placeholder="What's your number?*"
                value={form.phone}
                onChange={update("phone")}
                className={inputCls}
              />
              <input
                required
                type="text"
                placeholder="Which role are you applying for?*"
                value={form.role}
                onChange={update("role")}
                className={inputCls}
              />
              <input
                required
                type="url"
                placeholder="Show us what you've been working on. (Portfolio / Resume link)*"
                value={form.portfolio}
                onChange={update("portfolio")}
                className={inputCls}
              />
              <button
                type="submit"
                className="mt-2 rounded bg-fg px-6 py-4 text-sm font-normal text-bg transition hover:opacity-85"
              >
                Submit Application
              </button>
            </motion.form>
          )}
        </div>
      </div>
    </section>
  );
}
