"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

/* Parse "rgb(r,g,b)" / "rgba(r,g,b,a)" into [r,g,b,a]. */
function parseRgb(str: string): [number, number, number, number] | null {
  const m = str.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const p = m[1].split(",").map((v) => parseFloat(v.trim()));
  return [p[0], p[1], p[2], p[3] ?? 1];
}

/* Walk up from the element under the cursor to the first opaque background,
   and decide whether that background is dark. */
function isOverDarkBg(x: number, y: number): boolean {
  let el = document.elementFromPoint(x, y) as HTMLElement | null;
  while (el && el !== document.documentElement) {
    const rgb = parseRgb(getComputedStyle(el).backgroundColor);
    if (rgb && rgb[3] > 0.1) {
      const lum = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;
      return lum < 0.5;
    }
    el = el.parentElement;
  }
  return false; // no opaque bg found → treat as light → black cursor
}

export default function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 300, damping: 28 });
  const ringY = useSpring(y, { stiffness: 300, damping: 28 });
  const [active, setActive] = useState(false);
  const [view, setView] = useState(false);
  const [visible, setVisible] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const move = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
      const target = event.target as HTMLElement;
      setActive(Boolean(target.closest("a,button,input,textarea,select")));
      setView(Boolean(target.closest("[data-cursor='view']")));
      setDark(isOverDarkBg(event.clientX, event.clientY));
    };
    const leave = () => setVisible(false);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseleave", leave);
    };
  }, [x, y]);

  // Black by default; white only when the background underneath is dark.
  const color = dark ? "#ffffff" : "#0a0a0a";

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block">
      <motion.div
        className="fixed h-1.5 w-1.5 rounded-full"
        style={{
          x,
          y,
          translateX: "-50%",
          translateY: "-50%",
          opacity: visible ? 1 : 0,
          backgroundColor: color,
          transition: "background-color 200ms ease",
        }}
      />
      <motion.div
        className="fixed grid h-10 w-10 place-items-center rounded-full border text-[10px] font-normal uppercase"
        animate={{ scale: view ? 2 : active ? 1.8 : 1, opacity: visible ? 1 : 0 }}
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          borderColor: color,
          color,
          transition: "border-color 200ms ease, color 200ms ease",
        }}
      >
        {view ? "View" : ""}
      </motion.div>
    </div>
  );
}
