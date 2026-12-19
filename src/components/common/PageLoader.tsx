"use client";

import { motion, useReducedMotion } from "framer-motion";

interface PageLoaderProps {
  compact?: boolean;
  label?: string;
}

export function PageLoader({
  compact = false,
  label = "Preparing your experience...",
}: PageLoaderProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      role="status"
      aria-live="polite"
      className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${
        compact ? "py-12" : "py-16 lg:py-24"
      }`}
    >
      {/* Top branded spinner pill */}
      <div className="mb-10 flex flex-col items-center justify-center text-center">
        <div className="relative flex h-14 w-14 items-center justify-center">
          {!prefersReduced && (
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.1, ease: "linear" }}
              className="absolute inset-0 rounded-full border-[3px] border-[#EAEAEA] border-t-[#FFC928] dark:border-[#2A2A2A] dark:border-t-[#FFC928]"
            />
          )}
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFC928] text-[#171717]">
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3v3" />
              <path d="M5.6 5.6l2.1 2.1" />
              <path d="M18.4 5.6l-2.1 2.1" />
              <path d="M4 13h16" />
              <path d="M6 13a6 6 0 0 1 12 0" />
              <path d="M5 17h14" />
            </svg>
          </div>
        </div>
        <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-[#666666] dark:text-[#A3A3A3]">
          {label}
        </p>
      </div>

      {/* Editorial skeleton preview */}
      <div className="space-y-8 animate-pulse">
        <div className="rounded-2xl border border-[#EAEAEA] bg-[#FAFAF7] p-8 dark:border-[#262626] dark:bg-[#141414]">
          <div className="h-5 w-32 rounded-md bg-[#FFC928]/40" />
          <div className="mt-4 h-10 w-3/4 max-w-xl rounded-lg bg-[#EAEAEA] dark:bg-[#262626]" />
          <div className="mt-3 h-4 w-2/3 max-w-lg rounded bg-[#EAEAEA] dark:bg-[#262626]" />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white p-6 dark:border-[#262626] dark:bg-[#181818]"
            >
              <div className="aspect-[16/10] w-full rounded-xl bg-[#FAFAF7] dark:bg-[#222222]" />
              <div className="mt-5 h-5 w-2/3 rounded bg-[#EAEAEA] dark:bg-[#2A2A2A]" />
              <div className="mt-2.5 h-3.5 w-full rounded bg-[#EAEAEA]/70 dark:bg-[#242424]" />
              <div className="mt-2 h-3.5 w-4/5 rounded bg-[#EAEAEA]/70 dark:bg-[#242424]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
