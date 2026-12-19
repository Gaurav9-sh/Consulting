"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { enquirySchema } from "@/lib/validations";

type EnquiryFormValues = z.input<typeof enquirySchema>;

interface EnquiryFormProps {
  source?: string;
  compact?: boolean;
}

const BUSINESS_TYPES = [
  "New QSR Startup",
  "Expansion of Existing F&B Brand",
  "Cafe, Diner or Bar",
  "Cloud Kitchen / Delivery Brand",
  "Franchise Modeling & Rollout",
  "International Food Brand Entry",
];

const BUDGET_TIERS = [
  "Under ₹15 Lakhs",
  "₹15L – ₹35 Lakhs",
  "₹35L – ₹75 Lakhs",
  "₹75L – ₹1.5 Cr",
  "₹1.5 Cr+",
  "International / Multi-Unit",
];

export function EnquiryForm({
  source = "website",
  compact = false,
}: EnquiryFormProps) {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: "",
      mobile: "",
      email: "",
      city: "",
      businessType: "",
      projectBudget: "",
      message: "",
      source,
      website: "",
    },
  });

  const onSubmit = async (values: EnquiryFormValues) => {
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, source }),
      });

      const data = await response.json();
      if (!response.ok) {
        toast.error(data.error || "Unable to submit enquiry.");
        return;
      }

      toast.success(
        data.message || "Enquiry submitted! Our consulting team will contact you shortly."
      );
      setSubmitted(true);
      reset({ source, website: "" });
    } catch {
      toast.error("Network error. Please try again in a moment.");
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#EAEAEA] bg-[#FFF7D9]/60 p-8 text-center dark:border-[#2A2A2A] dark:bg-[#FFC928]/10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FFC928] text-[#171717]">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-bold text-[#171717] dark:text-[#F5F5F4]">
          Consultation Request Received
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#666666] dark:text-[#A3A3A3]">
          Thank you for sharing your hospitality vision. A senior F&amp;B
          strategist will review your brief and connect within 24 business hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-lg border border-[#171717] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#171717] transition-colors hover:bg-[#171717] hover:text-white dark:border-[#FFC928] dark:text-[#FFC928] dark:hover:bg-[#FFC928] dark:hover:text-[#171717]"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={compact ? "space-y-4" : "space-y-5"}
    >
      {/* Anti-spam honeypot field */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register("website")}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`fullName-${source}`}
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#171717] dark:text-[#F5F5F4]"
          >
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id={`fullName-${source}`}
            type="text"
            placeholder="e.g. Aarav Mehta"
            className="w-full rounded-lg border border-[#EAEAEA] bg-white px-4 py-3 text-sm text-[#171717] outline-none transition focus:border-[#FFC928] focus:ring-2 focus:ring-[#FFC928]/40 dark:border-[#2E2E2E] dark:bg-[#141414] dark:text-[#F5F5F4] dark:placeholder:text-[#737373]"
            {...register("fullName")}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`mobile-${source}`}
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#171717] dark:text-[#F5F5F4]"
          >
            Mobile Number <span className="text-red-500">*</span>
          </label>
          <input
            id={`mobile-${source}`}
            type="tel"
            placeholder="+91 98200 00000"
            className="w-full rounded-lg border border-[#EAEAEA] bg-white px-4 py-3 text-sm text-[#171717] outline-none transition focus:border-[#FFC928] focus:ring-2 focus:ring-[#FFC928]/40 dark:border-[#2E2E2E] dark:bg-[#141414] dark:text-[#F5F5F4] dark:placeholder:text-[#737373]"
            {...register("mobile")}
          />
          {errors.mobile && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {errors.mobile.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`email-${source}`}
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#171717] dark:text-[#F5F5F4]"
          >
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            id={`email-${source}`}
            type="email"
            placeholder="founder@brand.com"
            className="w-full rounded-lg border border-[#EAEAEA] bg-white px-4 py-3 text-sm text-[#171717] outline-none transition focus:border-[#FFC928] focus:ring-2 focus:ring-[#FFC928]/40 dark:border-[#2E2E2E] dark:bg-[#141414] dark:text-[#F5F5F4] dark:placeholder:text-[#737373]"
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`city-${source}`}
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#171717] dark:text-[#F5F5F4]"
          >
            City / Location
          </label>
          <input
            id={`city-${source}`}
            type="text"
            placeholder="Mumbai, Bengaluru, Dubai..."
            className="w-full rounded-lg border border-[#EAEAEA] bg-white px-4 py-3 text-sm text-[#171717] outline-none transition focus:border-[#FFC928] focus:ring-2 focus:ring-[#FFC928]/40 dark:border-[#2E2E2E] dark:bg-[#141414] dark:text-[#F5F5F4] dark:placeholder:text-[#737373]"
            {...register("city")}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`businessType-${source}`}
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#171717] dark:text-[#F5F5F4]"
          >
            Business Type
          </label>
          <select
            id={`businessType-${source}`}
            className="w-full rounded-lg border border-[#EAEAEA] bg-white px-4 py-3 text-sm text-[#171717] outline-none transition focus:border-[#FFC928] focus:ring-2 focus:ring-[#FFC928]/40 dark:border-[#2E2E2E] dark:bg-[#141414] dark:text-[#F5F5F4]"
            {...register("businessType")}
          >
            <option value="">Select format...</option>
            {BUSINESS_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={`projectBudget-${source}`}
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#171717] dark:text-[#F5F5F4]"
          >
            Project Budget
          </label>
          <select
            id={`projectBudget-${source}`}
            className="w-full rounded-lg border border-[#EAEAEA] bg-white px-4 py-3 text-sm text-[#171717] outline-none transition focus:border-[#FFC928] focus:ring-2 focus:ring-[#FFC928]/40 dark:border-[#2E2E2E] dark:bg-[#141414] dark:text-[#F5F5F4]"
            {...register("projectBudget")}
          >
            <option value="">Select budget range...</option>
            {BUDGET_TIERS.map((tier) => (
              <option key={tier} value={tier}>
                {tier}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor={`message-${source}`}
          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#171717] dark:text-[#F5F5F4]"
        >
          Business Concept &amp; Goals
        </label>
        <textarea
          id={`message-${source}`}
          rows={compact ? 3 : 4}
          placeholder="Tell us about your food concept, target city, number of outlets, or operational challenges..."
          className="w-full rounded-lg border border-[#EAEAEA] bg-white px-4 py-3 text-sm text-[#171717] outline-none transition focus:border-[#FFC928] focus:ring-2 focus:ring-[#FFC928]/40 dark:border-[#2E2E2E] dark:bg-[#141414] dark:text-[#F5F5F4] dark:placeholder:text-[#737373]"
          {...register("message")}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#FFC928] px-6 py-3.5 text-sm font-bold text-[#171717] transition-all hover:bg-[#F5B900] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Submitting Enquiry...</span>
          </>
        ) : (
          <>
            <span>Submit Enquiry</span>
            <Send className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
