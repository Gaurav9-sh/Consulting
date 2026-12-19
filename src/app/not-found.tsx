import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAFAF7] px-4 text-center dark:bg-[#0F0F0F]">
      <span className="rounded-md bg-[#FFC928] px-3 py-1 text-xs font-extrabold uppercase tracking-widest text-[#171717]">
        404 — Page Not Found
      </span>
      <h1 className="mt-5 font-display text-4xl font-extrabold text-[#171717] dark:text-[#F5F5F4] sm:text-5xl">
        We couldn&apos;t find that page.
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#666666] dark:text-[#A3A3A3]">
        The consulting service, case study, or article you requested may have
        moved or been unpublished.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#FFC928] px-6 py-3 text-sm font-bold text-[#171717] transition hover:bg-[#F5B900]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Return Home</span>
      </Link>
    </div>
  );
}
