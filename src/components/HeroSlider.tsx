"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

interface Slide {
  id: string;
  tag: string;
  title: string;
  image: string;
  alt: string;
  href: string;
}

const SLIDES: Slide[] = [
  {
    id: "aerial",
    tag: "01 / Aerial",
    title: "Advanced Aerial Mapping & Inspection Solutions",
    image: "/images/hero-aerial.jpg",
    alt: "Professional surveying drone capturing aerial data",
    href: "/services#aerial-mapping",
  },
  {
    id: "surface",
    tag: "02 / Surface",
    title: "Precision Hydrographic Surveys for Insightful Solutions",
    image: "/images/hero-surface.jpg",
    alt: "Hydrographic surveying vessel operating on a water surface",
    href: "/services#hydrographic-surveys",
  },
  {
    id: "underwater",
    tag: "03 / Underwater",
    title: "Expert Underwater Inspection Solutions",
    image: "/images/hero-underwater.jpg",
    alt: "Professional underwater remotely operated vehicle inspecting submerged infrastructure",
    href: "/services#underwater-inspection",
  },
];

export function HeroSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const current = SLIDES[active];

  return (
    <section className="relative bg-[#FFFFFF] border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#199DC7]/30 bg-[#199DC7]/5 px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#E24C4A]" />
              <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#199DC7]">
                {current.tag}
              </span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-[#1A252C] sm:text-5xl lg:text-[54px] lg:leading-[1.1]">
              {current.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={current.href}
                className="inline-flex items-center gap-2 rounded-md bg-[#199DC7] px-6 py-3.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#E24C4A]"
              >
                <span>Learn More</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-[#FFFFFF] px-6 py-3.5 text-sm font-semibold text-[#1A252C] transition-colors hover:border-[#199DC7] hover:text-[#199DC7]"
              >
                <span>Enquire Now</span>
              </Link>
            </div>

            {/* Slide Switcher Tabs */}
            <div className="pt-6 border-t border-slate-200 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 sm:gap-4">
                {SLIDES.map((slide, idx) => {
                  const isCurrent = idx === active;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActive(idx)}
                      className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-mono uppercase tracking-wider transition-colors ${
                        isCurrent
                          ? "bg-[#199DC7] text-[#FFFFFF]"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {slide.id}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActive((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)
                  }
                  aria-label="Previous slide"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-slate-200 text-[#1A252C] hover:border-[#199DC7] hover:text-[#199DC7]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActive((prev) => (prev + 1) % SLIDES.length)}
                  aria-label="Next slide"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-slate-200 text-[#1A252C] hover:border-[#199DC7] hover:text-[#199DC7]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50 shadow-sm">
              {SLIDES.map((slide, idx) => (
                <img
                  key={slide.id}
                  src={slide.image}
                  alt={slide.alt}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                    idx === active ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                />
              ))}
              <div className="absolute bottom-3 left-3 rounded-md bg-[#FFFFFF]/95 px-3 py-1.5 text-xs font-mono text-[#1A252C] border border-slate-200">
                {current.tag}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
