import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-neutral-900 font-sans dark:bg-[#0A0A0A] dark:text-neutral-100">
        <ThemeProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
