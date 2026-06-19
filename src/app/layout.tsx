import type { Metadata } from "next";
import { League_Spartan, Poppins } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/ui/CustomCursor";
import PageLoader from "@/components/ui/PageLoader";
import SmoothScroll from "@/components/ui/SmoothScroll";
import ThemeToggle from "@/components/ui/ThemeToggle";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import ThemeProvider from "@/components/ThemeProvider";
import "./globals.css";

const spartan = League_Spartan({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-spartan",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "a-tom. Content | Video Production Studio",
  description:
    "a-tom. Content is a video production studio that crafts brand films, social media content, and campaigns for ambitious brands.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spartan.variable} ${poppins.variable}`}
    >
      <body className="theme-transition">
        <ThemeProvider>
          <PageLoader />
          <CustomCursor />
          <SmoothScroll>
            <div className="flex min-h-screen flex-col">
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </SmoothScroll>
          <div className="fixed bottom-5 right-5 z-[60] flex flex-row items-center gap-3 md:bottom-6 md:right-6">
            <ThemeToggle className="h-11 w-11 border-border bg-bg/85 text-fg shadow-[0_12px_36px_rgba(0,0,0,0.16)] backdrop-blur-md hover:bg-panel" />
            <WhatsAppFloat />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
