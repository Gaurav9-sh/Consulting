"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Loader2, Lock } from "lucide-react";
import { toast } from "sonner";
import { LogoMark } from "@/components/common/LogoMark";
import { ThemeToggle } from "@/components/common/ThemeToggle";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid email or password.");
        toast.error(data.error || "Login failed.");
        return;
      }

      toast.success("Welcome back to Solis Admin.");
      router.push("/admin/dashboard");
      router.refresh();
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-center bg-[#FAFAF7] px-4 py-12 dark:bg-[#0F0F0F]">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-8 flex items-center justify-between">
          <LogoMark companyName="Solis Hospitality" />
          <div className="flex items-center gap-3">
            <ThemeToggle className="h-9 w-9" />
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#666666] hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F4]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Site</span>
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-[#EAEAEA] bg-white p-8 shadow-sm dark:border-[#2A2A2A] dark:bg-[#181818]">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFC928] text-[#171717]">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="mt-5 font-display text-2xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
            Admin Portal Sign In
          </h1>
          <p className="mt-1.5 text-sm text-[#666666] dark:text-[#A3A3A3]">
            Authenticate with your administrator credentials to manage services,
            projects, enquiries, and site content.
          </p>

          {error && (
            <div className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#171717] dark:text-[#F5F5F4]"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@solishospitality.com"
                className="w-full rounded-lg border border-[#EAEAEA] bg-white px-4 py-3 text-sm text-[#171717] outline-none focus:border-[#FFC928] focus:ring-2 focus:ring-[#FFC928]/40 dark:border-[#2E2E2E] dark:bg-[#121212] dark:text-[#F5F5F4]"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#171717] dark:text-[#F5F5F4]"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-lg border border-[#EAEAEA] bg-white px-4 py-3 text-sm text-[#171717] outline-none focus:border-[#FFC928] focus:ring-2 focus:ring-[#FFC928]/40 dark:border-[#2E2E2E] dark:bg-[#121212] dark:text-[#F5F5F4]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#FFC928] px-6 py-3.5 text-sm font-bold text-[#171717] transition hover:bg-[#F5B900] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Verifying...</span>
                </>
              ) : (
                <span>Sign In to Dashboard</span>
              )}
            </button>
          </form>

          <p className="mt-6 border-t border-[#EAEAEA] pt-4 text-center text-xs text-[#666666] dark:border-[#2A2A2A] dark:text-[#A3A3A3]">
            Admin accounts are provisioned securely via CLI (`npm run create-admin`).
          </p>
        </div>
      </div>
    </div>
  );
}
