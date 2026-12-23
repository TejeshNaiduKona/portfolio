import type { Metadata } from "next";
import {
  Caveat,
  Geist_Mono,
  Inter,
  Newsreader,
} from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  weight: ["500", "600"],
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: "Kona Tejesh Naidu — AI & Software Engineer",
  description:
    "Engineering AI systems and cross-platform software from first principles.",
  openGraph: {
    title: "Kona Tejesh Naidu — AI & Software Engineer",
    description:
      "Engineering AI systems and cross-platform software from first principles.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kona Tejesh Naidu — AI & Software Engineer",
    description:
      "Engineering AI systems and cross-platform software from first principles.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${geistMono.variable} ${caveat.variable} ${newsreader.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-neutral-900 font-sans dark:bg-[#0A0A0A] dark:text-neutral-100">
        <ThemeProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
