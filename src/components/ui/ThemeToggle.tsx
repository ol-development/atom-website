"use client";

import { useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { easeExpo } from "@/lib/animations";

const subscribeToMount = () => () => {};
const getMountedSnapshot = () => true;
const getServerSnapshot = () => false;

/* Sun / Moon theme toggle.
   - Shows a Moon while in dark mode (click → switch to light),
     and a Sun while in light mode (click → switch to dark).
   - `mounted` guard prevents a hydration mismatch: the server has no
     idea which theme the client resolved, so we render the icon only
     after mount. */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribeToMount,
    getMountedSnapshot,
    getServerSnapshot
  );

  const isDark = mounted ? resolvedTheme === "dark" : true;

  return (
    <button
      type="button"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={`relative grid h-9 w-9 place-items-center overflow-hidden rounded-full border transition-all duration-500 hover:scale-105 active:scale-95 ${className}`}
    >
      <span className="relative block h-[18px] w-[18px]">
        <AnimatePresence mode="wait" initial={false}>
          {mounted && (
            <motion.span
              key={isDark ? "moon" : "sun"}
              initial={{ y: 14, opacity: 0, rotate: -90 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              exit={{ y: -14, opacity: 0, rotate: 90 }}
              transition={{ duration: 0.35, ease: easeExpo }}
              className="absolute inset-0 grid place-items-center"
            >
              {isDark ? (
                <Moon className="h-[18px] w-[18px]" strokeWidth={1.75} />
              ) : (
                <Sun className="h-[18px] w-[18px]" strokeWidth={1.75} />
              )}
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </button>
  );
}
