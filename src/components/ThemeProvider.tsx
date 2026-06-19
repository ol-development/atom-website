"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ComponentProps } from "react";

/* App-wide theme provider.
   - attribute="class"  → toggles `.dark` on <html>, which our CSS variables key off.
   - defaultTheme="dark" → site loads in dark mode on first visit.
   - enableSystem={false} → ignore OS preference; we default to dark explicitly.
   - the user's choice is then persisted by next-themes across visits. */
export default function ThemeProvider({
  children,
  ...props
}: ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange={false}
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}
