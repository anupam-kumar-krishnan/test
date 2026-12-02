"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useState } from "react";

const logos = ["Acumatica", "COMMERCE", "KOMAR", "mustard.", "Sage"];

export default function Hero() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#051127] via-[#0049C6] to-white text-white">
      {/* Full-height vertical lines - hidden on very small screens */}
      <div className="pointer-events-none absolute left-4 top-0 h-full w-px bg-white/10 sm:left-6 md:left-24 lg:left-36" />
      <div className="pointer-events-none absolute right-4 top-0 h-full w-px bg-white/10 sm:right-6 md:right-24 lg:right-36" />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-4 py-4 sm:px-6 md:pl-24 md:pr-24 lg:pl-40 lg:pr-40">
        <div className="flex items-center gap-4 sm:gap-6">
          <Link href="/" className="flex items-center gap-2">
            {/* Cloud-like logo icon */}
            <svg viewBox="0 0 24 24" fill="#146DFC" className="h-6 w-6 shrink-0 translate-y-1 sm:h-7 sm:w-7">
              <path d="M4.5 10.5c0-2.5 2-4.5 4.5-4.5.5 0 1 .1 1.5.3C11 4.5 12.5 3 14.5 3c2.8 0 5 2.2 5 5 0 .3 0 .6-.1.9.6.4 1.1 1 1.1 1.8 0 1.1-.9 2-2 2H5c-1.7 0-3-1.3-3-3 0-1.4 1-2.6 2.5-2.9z" />
            </svg>
            <span className="text-base font-semibold tracking-tight leading-none sm:text-lg">mindcloud</span>
          </Link>
        </div>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 sm:gap-8 text-sm font-normal text-white/90 md:flex">
          {["Products", "Apps", "Resources", "Docs"].map((l) => (
            <a key={l} href="#" className="transition-colors hover:text-white">
              {l}
            </a>
          ))}
        </nav>

        {/* Desktop auth buttons */}
        <div className="hidden items-center gap-4 sm:gap-6 md:flex">
          <Link href="/login" className="text-sm font-semibold text-white/90 transition-colors hover:text-white">
            Sign in
          </Link>
          <div className="flex items-center gap-1">
            <Link
              href="/login"
              className="flex items-center gap-1 text-sm font-semibold text-white transition-colors hover:text-white/80"
            >
              Get started
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg md:hidden"
          aria-label="Toggle menu"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
            {mobileMenuOpen ? (
              <path d="M18 6 6 18M6 6l12 12" />
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18" />
            )}
          </svg>
        </button>
      </header>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="relative z-20 border-b border-white/10 bg-[#051127]/95 backdrop-blur-md md:hidden"
        >
          <nav className="flex flex-col gap-4 px-4 py-6">
            {["Products", "Apps", "Resources", "Docs"].map((l) => (
              <a key={l} href="#" className="text-sm font-normal text-white/90 transition-colors hover:text-white">
                {l}
              </a>
            ))}
            <div className="flex items-center gap-4 pt-4 border-t border-white/10">
              <Link href="/login" className="text-sm font-semibold text-white/90 transition-colors hover:text-white">
                Sign in
              </Link>
              <Link
                href="/login"
                className="flex items-center gap-1 text-sm font-semibold text-white transition-colors hover:text-white/80"
              >
                Get started
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
            </div>
          </nav>
        </motion.div>
      )}

      {/* Horizontal line after navbar */}
      <div className="relative z-10 h-px w-full bg-white/10" />

      {/* Main content */}
      <section className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 pb-20 pt-6 text-center sm:px-6 sm:pb-24 sm:pt-8 md:pt-12">
        {/* Inc banner */}
        <div className="mb-8 mt-8 inline-flex sm:mb-10 sm:mt-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative inline-flex items-center gap-2 sm:gap-3 rounded-full border border-white/20 bg-gradient-to-r from-[#3B82F6]/30 to-[#8B5CF6]/30 px-3 py-1.5 text-[11px] text-white backdrop-blur-md sm:px-4 sm:text-xs"
          >
            <span className="font-medium">#351 on the Inc. 5000 with 981% growth</span>
            <div className="h-3 w-px bg-white/30" />
            <a href="#" className="font-medium text-white hover:underline">
              Read more
            </a>
          </motion.div>
        </div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-3xl text-[28px] font-normal leading-[1.15] tracking-tight sm:text-[32px] md:text-[38px] lg:text-[52px]"
        >
          Connect to anything.<br />
          <span className="text-[#BADFFF]">Automate everything.</span>
        </motion.h1>

        {/* Subhead */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/85 sm:mt-7 sm:text-[17px] md:text-[18px]"
        >
          MindCloud connects all your tools and builds workflows for you,<br />
          so your systems work together without engineering overhead.
        </motion.p>

        {/* Input field */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 w-full max-w-sm sm:mt-12 sm:max-w-md"
        >
          <div className="relative rounded-2xl bg-white px-5 py-3.5 shadow-2xl sm:px-7 sm:py-4">
            <input
              type="text"
              placeholder="Start right now. What should we automate?"
              className="w-full bg-transparent text-[14px] text-[#0F172A] placeholder:text-slate-400 outline-none sm:text-[15px]"
            />
            <div className="mt-2.5 flex items-center justify-end gap-2 sm:mt-3 sm:gap-3">
              <svg viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 shrink-0 cursor-pointer">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                <line x1="12" x2="12" y1="19" y2="23" />
                <line x1="8" x2="16" y1="23" y2="23" />
              </svg>
              <button className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1B7EFF] text-white transition-colors hover:bg-[#0284C7] sm:h-9 sm:w-9">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                  <path d="M12 19V5" /><path d="m5 12 7-7 7 7" />
                </svg>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Trust strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 w-full sm:mt-28"
        >
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
            <p className="text-center text-sm font-medium text-white/80 sm:text-left hidden sm:block">
              Trusted by fast-growing companies around the world
            </p>
            <div className="flex items-center gap-2 whitespace-nowrap sm:gap-6 md:gap-8 lg:gap-12">
              {logos.map((logo) => (
                <span key={logo} className="text-sm font-semibold tracking-tight text-white/95 md:text-lg lg:text-xl shrink-0">
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
