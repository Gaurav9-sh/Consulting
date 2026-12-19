"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Admin route error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[55vh] items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-[#EAEAEA] bg-white p-8 text-center dark:border-[#2A2A2A] dark:bg-[#181818]">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFC928] text-[#171717]">
          <AlertTriangle className="h-6 w-6" />
        </div>
        <h2 className="mt-4 font-display text-xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
          Unable to Load Admin View
        </h2>
        <p className="mt-2 text-sm text-[#666666] dark:text-[#A3A3A3]">
          There was a temporary issue loading this admin screen. Try refreshing
          or return to the dashboard.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 rounded-lg bg-[#FFC928] px-4 py-2.5 text-xs font-bold text-[#171717] hover:bg-[#F5B900]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Retry</span>
          </button>
          <Link
            href="/admin/dashboard"
            className="rounded-lg border border-[#EAEAEA] px-4 py-2.5 text-xs font-bold text-[#171717] dark:border-[#2A2A2A] dark:text-[#F5F5F4]"
          >
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
