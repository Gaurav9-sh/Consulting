"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-[#FAFAF7] px-4 text-[#171717]">
        <div className="w-full max-w-md rounded-2xl border border-[#EAEAEA] bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFC928] font-bold text-[#171717]">
            !
          </div>
          <h1 className="mt-4 text-2xl font-extrabold">
            Unable to Load Application
          </h1>
          <p className="mt-2 text-sm text-[#666666]">
            An unexpected error interrupted loading. Please try again.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="mt-6 rounded-lg bg-[#FFC928] px-5 py-2.5 text-sm font-bold text-[#171717] hover:bg-[#F5B900]"
          >
            Reload Page
          </button>
        </div>
      </body>
    </html>
  );
}
