"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, RefreshCw } from "lucide-react";

export default function WebsiteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Page render error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[65vh] items-center justify-center bg-white px-4 py-16 dark:bg-[#0F0F0F]">
      <div className="w-full max-w-lg rounded-2xl border border-[#EAEAEA] bg-[#FAFAF7] p-8 text-center dark:border-[#2A2A2A] dark:bg-[#181818]">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFC928] text-[#171717]">
          <AlertTriangle className="h-7 w-7" />
        </div>
        <h1 className="mt-5 font-display text-2xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
          Something Delayed Loading This Page
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-[#666666] dark:text-[#A3A3A3]">
          We hit a temporary hiccup while fetching the latest hospitality content.
          Please retry or head back to the homepage.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 rounded-lg bg-[#FFC928] px-5 py-3 text-sm font-bold text-[#171717] transition hover:bg-[#F5B900] active:scale-[0.98]"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Retry Page</span>
          </button>

          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-[#EAEAEA] bg-white px-5 py-3 text-sm font-bold text-[#171717] transition hover:border-[#FFC928] dark:border-[#2A2A2A] dark:bg-[#121212] dark:text-[#F5F5F4]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Go Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
