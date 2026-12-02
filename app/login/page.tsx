"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.2 } },
};

const item = {
  hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const spring = { type: "spring", stiffness: 300, damping: 24 } as const;

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please fill in all fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    // Simulate async login — replace with real API call
    setTimeout(() => {
      setLoading(false);
      setError("Invalid email or password.");
    }, 1200);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050B1E] flex items-center justify-center p-6">
      {/* Aurora gradient blobs */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute -top-[20%] -left-[10%] h-[60vmax] w-[60vmax] rounded-full opacity-30 blur-[110px]"
          style={{ background: "radial-gradient(circle, #0EA5E9 0%, transparent 60%)" }}
          animate={{ x: [0, 60, -20, 0], y: [0, 40, 80, 0], scale: [1, 1.15, 0.95, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-[25%] -right-[15%] h-[55vmax] w-[55vmax] rounded-full opacity-25 blur-[110px]"
          style={{ background: "radial-gradient(circle, #1D4ED8 0%, transparent 60%)" }}
          animate={{ x: [0, -50, 30, 0], y: [0, -60, -10, 0], scale: [1, 0.9, 1.12, 1] }}
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut", delay: -8 }}
        />
        <motion.div
          className="absolute top-[35%] left-[55%] h-[40vmax] w-[40vmax] rounded-full opacity-15 blur-[100px]"
          style={{ background: "radial-gradient(circle, #38BDF8 0%, transparent 60%)" }}
          animate={{ x: [0, -40, 20, 0], y: [0, 30, -40, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: -4 }}
        />
        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 70% 60% at 50% 45%, black, transparent)",
            WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 45%, black, transparent)",
          }}
        />
        {/* Bottom fade to white */}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-white/90 via-white/30 to-transparent" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 w-full max-w-[440px]"
      >
        {/* Gradient ring card */}
        <div className="rounded-[28px] bg-gradient-to-b from-white/40 via-white/15 to-white/5 p-[1.5px] shadow-[0_30px_80px_rgba(2,6,23,0.5)]">
          <motion.div
            variants={item}
            className="rounded-[26.5px] border border-white/20 bg-slate-950/40 px-8 py-10 backdrop-blur-2xl md:px-10 md:py-12"
          >
            {/* Logo */}
            <motion.div variants={item} className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 shadow-[0_10px_30px_rgba(14,165,233,0.5)]">
              <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7" aria-hidden="true">
                <path d="M12 2 2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </motion.div>

            <motion.h1
              variants={item}
              className="font-display bg-gradient-to-r from-white via-sky-100 to-sky-300 bg-clip-text text-center text-[28px] font-semibold tracking-tight text-transparent"
            >
              Welcome back
            </motion.h1>
            <motion.p variants={item} className="mb-9 mt-2.5 text-center text-[15px] text-slate-300/90">
              Enter your credentials to access your account
            </motion.p>

            {/* Error */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginBottom: 0, scale: 0.97 }}
                  animate={{ opacity: 1, height: "auto", marginBottom: 20, scale: 1 }}
                  exit={{ opacity: 0, height: 0, marginBottom: 0, scale: 0.97 }}
                  transition={spring}
                  className="overflow-hidden rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-2.5 text-center text-[13.5px] text-red-300"
                  role="alert"
                >
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} noValidate>
              {/* Email */}
              <motion.div variants={item} className="mb-5">
                <label htmlFor="email" className="font-display mb-2 block text-[13px] font-medium tracking-wide text-slate-300">
                  Email
                </label>
                <div className="group relative">
                  <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px] text-slate-500 transition-colors duration-200 group-focus-within:text-sky-400" aria-hidden="true">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </div>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    className="w-full rounded-xl border border-white/10 bg-white/[0.06] py-3.5 pl-11 pr-4 text-[15px] text-white placeholder-slate-500 outline-none backdrop-blur-sm transition-all duration-200 focus:border-sky-400/50 focus:bg-white/[0.09] focus:ring-4 focus:ring-sky-400/15"
                  />
                </div>
              </motion.div>

              {/* Password */}
              <motion.div variants={item} className="mb-6">
                <label htmlFor="password" className="font-display mb-2 block text-[13px] font-medium tracking-wide text-slate-300">
                  Password
                </label>
                <div className="group relative">
                  <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px] text-slate-500 transition-colors duration-200 group-focus-within:text-sky-400" aria-hidden="true">
                      <rect x="3" y="11" width="18" height="11" rx="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                  </div>
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    className="w-full rounded-xl border border-white/10 bg-white/[0.06] py-3.5 pl-11 pr-12 text-[15px] text-white placeholder-slate-500 outline-none backdrop-blur-sm transition-all duration-200 focus:border-sky-400/50 focus:bg-white/[0.09] focus:ring-4 focus:ring-sky-400/15"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-2.5 cursor-pointer rounded-lg p-1.5 text-slate-400 transition-colors duration-200 hover:bg-white/10 hover:text-sky-300"
                  >
                    {showPassword ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]">
                        <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                        <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                        <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                        <line x1="2" x2="22" y1="2" y2="22" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]">
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </motion.div>

              {/* Options */}
              <motion.div variants={item} className="mb-8 flex items-center justify-between text-[13.5px]">
                <label className="group flex cursor-pointer select-none items-center gap-2.5 text-slate-300">
                  <span className="relative flex items-center">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="peer h-[18px] w-[18px] cursor-pointer appearance-none rounded-md border border-white/20 bg-white/[0.06] transition-all duration-200 checked:border-transparent checked:bg-gradient-to-br checked:from-sky-400 checked:to-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/40"
                    />
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="white"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="pointer-events-none absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-200 peer-checked:opacity-100"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  Remember me
                </label>
                <a href="#" className="font-medium text-sky-300/90 transition-colors duration-200 hover:text-sky-200">
                  Forgot password?
                </a>
              </motion.div>

              {/* Submit */}
              <motion.button
                variants={item}
                type="submit"
                disabled={loading}
                whileHover={{ y: -2 }}
                whileTap={{ y: 0, scale: 0.98 }}
                transition={spring}
                className="font-display group relative w-full cursor-pointer overflow-hidden rounded-xl bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-500 py-3.5 text-[15px] font-semibold tracking-wide text-white shadow-[0_10px_30px_rgba(14,165,233,0.35)] transition-shadow duration-300 hover:shadow-[0_14px_40px_rgba(14,165,233,0.5)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-400/40 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {/* Shimmer sweep */}
                <motion.span
                  className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                  initial={{ x: "-160%", skewX: -20 }}
                  animate={{ x: "320%" }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3, ease: "easeInOut" }}
                />
                <span className="relative flex items-center justify-center gap-2">
                  {loading ? (
                    <>
                      <motion.svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        className="h-4 w-4"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                        aria-hidden="true"
                      >
                        <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                      </motion.svg>
                      Signing in…
                    </>
                  ) : (
                    "Sign In"
                  )}
                </span>
              </motion.button>
            </form>

            <motion.p variants={item} className="mt-8 text-center text-sm text-slate-400">
              Don&apos;t have an account?{" "}
              <a href="#" className="font-semibold text-sky-300 transition-colors duration-200 hover:text-sky-200">
                Create one
              </a>
            </motion.p>
          </motion.div>
        </div>

        {/* Caption under card */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-8 text-center text-xs tracking-wide text-slate-500"
        >
          Protected by enterprise-grade security
        </motion.p>
      </motion.div>
    </main>
  );
}
