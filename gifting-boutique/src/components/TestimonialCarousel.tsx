"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/catalog/constants";

export function TestimonialCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () =>
    setActiveIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () =>
    setActiveIndex((i) => (i + 1) % TESTIMONIALS.length);

  const current = TESTIMONIALS[activeIndex];

  return (
    <div className="mx-auto max-w-4xl">
      <div className="relative overflow-hidden rounded-[2rem] border border-[#8d7568]/15 bg-[#faf6f0] px-6 py-10 shadow-sm sm:px-14 sm:py-14">
        <div className="mb-6 flex items-center justify-between">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#f3e0dd]/70 px-3.5 py-1 text-[11px] font-medium text-[#945955]">
            <Quote className="h-3.5 w-3.5" />
            <span>Demo Customer Stories</span>
          </div>
          <div className="flex items-center gap-1 text-[#b87b77]">
            {Array.from({ length: current.rating }).map((_, idx) => (
              <Star key={idx} className="h-4 w-4 fill-current" />
            ))}
          </div>
        </div>

        <blockquote className="font-serif text-2xl leading-relaxed text-[#3a2b24] sm:text-3xl">
          &ldquo;{current.quote}&rdquo;
        </blockquote>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#8d7568]/15 pt-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-[#3a2b24]">
              {current.author} · {current.location}
            </p>
            <p className="mt-0.5 text-xs text-[#8d7568]">
              {current.giftPurchased}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="rounded-full border border-[#8d7568]/30 p-2.5 text-[#3a2b24] transition hover:bg-[#f4ece1]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex gap-1.5 px-2">
              {TESTIMONIALS.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View review ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === activeIndex ? "w-6 bg-[#945955]" : "w-2 bg-[#d8c7b6]"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="rounded-full border border-[#8d7568]/30 p-2.5 text-[#3a2b24] transition hover:bg-[#f4ece1]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
