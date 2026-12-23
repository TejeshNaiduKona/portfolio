import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BlurFade } from "@/components/motion/BlurFade";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Kona Tejesh Naidu.",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900 dark:bg-[#0A0A0A] dark:text-neutral-100">
      <Navbar />

      <main className="mx-auto w-full max-w-3xl flex-1 px-5 pb-20 pt-28 sm:px-6">
        <BlurFade delay={0.05}>
          <div className="border-b border-dashed border-neutral-200 pb-4 dark:border-neutral-800">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-neutral-500 transition-colors hover:text-neutral-950 dark:hover:text-neutral-100"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>HOME</span>
            </Link>
          </div>

          <header className="border-b border-neutral-200 py-8 dark:border-neutral-800/80">
            <h1 className="font-serif-display text-4xl font-normal not-italic tracking-tight text-neutral-950 dark:text-neutral-50 sm:text-5xl">
              Let&apos;s connect
            </h1>
            <p className="mt-3 max-w-[54ch] text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300 sm:text-[16px]">
              Have a project, an internship or just a question? Send me a
              message here. It goes straight to my inbox.
            </p>
          </header>
        </BlurFade>

        <ContactForm
          email="ktejeshnaidu@gmail.com"
          linkedinUrl="https://www.linkedin.com/in/ktejeshnaidu"
        />
      </main>

      <Footer />
    </div>
  );
}
