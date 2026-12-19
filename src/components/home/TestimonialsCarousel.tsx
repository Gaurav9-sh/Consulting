"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { FadeUp } from "@/components/common/MotionPrimitives";
import type { TestimonialDTO } from "@/types";

interface TestimonialsCarouselProps {
  testimonials: TestimonialDTO[];
}

export function TestimonialsCarousel({
  testimonials,
}: TestimonialsCarouselProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || testimonials.length <= 1) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused, testimonials.length]);

  if (testimonials.length === 0) return null;

  const current = testimonials[active];

  return (
    <section className="border-y border-[#EAEAEA] bg-[#FAFAF7] py-20 dark:border-[#262626] dark:bg-[#141414] lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeUp className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5B900]">
              Client Voices
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-[#171717] dark:text-[#F5F5F4] sm:text-4xl">
              Trusted by Founders &amp; Hospitality Leaders
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() =>
                setActive(
                  (prev) => (prev - 1 + testimonials.length) % testimonials.length
                )
              }
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#EAEAEA] bg-white text-[#171717] transition hover:border-[#FFC928] hover:bg-[#FFF7D9] dark:border-[#2A2A2A] dark:bg-[#1A1A1A] dark:text-[#F5F5F4] dark:hover:border-[#FFC928] dark:hover:bg-[#262626]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() =>
                setActive((prev) => (prev + 1) % testimonials.length)
              }
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#EAEAEA] bg-white text-[#171717] transition hover:border-[#FFC928] hover:bg-[#FFF7D9] dark:border-[#2A2A2A] dark:bg-[#1A1A1A] dark:text-[#F5F5F4] dark:hover:border-[#FFC928] dark:hover:bg-[#262626]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </FadeUp>

        <div
          className="mt-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current._id || active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl border border-[#EAEAEA] bg-white p-8 dark:border-[#2A2A2A] dark:bg-[#1A1A1A] sm:p-12"
            >
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 border-[#FFC928] bg-[#FFF7D9] dark:bg-[#262626] lg:h-28 lg:w-28">
                      {current.profileImage ? (
                        <Image
                          src={current.profileImage}
                          alt={current.clientName}
                          fill
                          className="object-cover"
                          sizes="112px"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center font-display text-2xl font-extrabold text-[#171717] dark:text-[#FFC928]">
                          {current.clientName.slice(0, 2).toUpperCase()}
                        </div>
                      )}
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                        {current.clientName}
                      </h3>
                      <p className="mt-0.5 text-sm font-semibold text-[#666666] dark:text-[#A3A3A3]">
                        {current.designation}, {current.companyName}
                      </p>
                      <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#F5B900]">
                        {current.location}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[#FFC928]">
                      {Array.from({ length: current.rating || 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-[#FFC928] text-[#FFC928]"
                        />
                      ))}
                    </div>
                    <Quote className="h-8 w-8 fill-[#FFC928]/40 text-[#FFF7D9] dark:text-[#FFC928]/30" />
                  </div>

                  <blockquote className="mt-5 font-display text-xl font-semibold leading-relaxed text-[#171717] dark:text-[#F5F5F4] sm:text-2xl">
                    &ldquo;{current.testimonial}&rdquo;
                  </blockquote>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Indicator dots */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {testimonials.map((item, idx) => (
              <button
                key={item._id || idx}
                type="button"
                aria-label={`View testimonial ${idx + 1}`}
                onClick={() => setActive(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  idx === active
                    ? "w-8 bg-[#FFC928]"
                    : "w-2.5 bg-[#EAEAEA] dark:bg-[#2A2A2A]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
