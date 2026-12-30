"use client";

import React, { useEffect, useState } from "react";
import { RiveCanvas } from "./ui/TextAnimations";

const HERO_WORDS_PRIMARY = ["Mapping", "the", "Future,", "One", "Flight", "at", "a", "Time."];
const HERO_WORDS_SECONDARY = [
  "Aerial",
  "mapping,",
  "hydrographic",
  "surveying",
  "&",
  "underwater",
  "inspection.",
];

export function HeroSection() {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setRevealed(true), 120);
    return () => window.clearTimeout(t);
  }, []);

  const handleScrollDown = () => {
    const intro = document.getElementById("intro-section");
    if (intro) {
      intro.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative flex h-svh flex-col overflow-hidden bg-[#FFFFFF] px-2 md:px-4 dsk:px-6"
    >
      <div className="relative min-h-0 flex-1">
        <div
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(25,157,199,0.08)_0%,#FFFFFF_100%)] transition-[clip-path] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            clipPath: revealed ? "inset(0 0 0% 0)" : "inset(0 0 100% 0)",
          }}
        >
          <div className="-translate-y-1/2 absolute inset-x-0 top-1/2 flex items-center justify-center px-8 md:top-0 md:translate-y-0 md:mt-[calc(76px+8%)]">
            <img
              src="/images/mavic-logo.png"
              alt="Mavic Aviation"
              className="w-full max-w-[780px] opacity-15 object-contain transition-all duration-1000 ease-out select-none pointer-events-none"
              style={{
                filter: revealed ? "blur(0px)" : "blur(40px)",
                transform: revealed ? "translateY(0px)" : "translateY(40px)",
              }}
            />
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="flex flex-col gap-2 pt-6 md:grid md:grid-cols-12 md:gap-0 md:pt-0 md:py-6">
          <div className="relative z-10 md:col-span-6 pr-8 md:pr-0 dsk:pr-8">
            <p
              className="max-w-120 text-xl leading-7 tracking-[-0.4px] text-[#199DC7] dsk:text-2xl dsk:leading-8 dsk:tracking-[-0.8px]"
              style={{ fontWeight: 400 }}
            >
              <span>
                {HERO_WORDS_PRIMARY.map((word, i) => (
                  <span key={word + i}>
                    <span
                      className={`inline-block will-change-[filter] transition-[filter,opacity] duration-700 ease-out ${
                        word === "Future," ? "text-[#E24C4A]" : ""
                      }`}
                      style={{
                        filter: revealed ? "blur(0px)" : "blur(24px)",
                        opacity: revealed ? 1 : 0,
                        transitionDelay: `${150 + i * 55}ms`,
                      }}
                    >
                      {word}
                    </span>{" "}
                  </span>
                ))}
              </span>
              <span className="text-[#1A252C]/70">
                {HERO_WORDS_SECONDARY.map((word, i) => (
                  <span key={word + i}>
                    <span
                      className="inline-block will-change-[filter] transition-[filter,opacity] duration-700 ease-out"
                      style={{
                        filter: revealed ? "blur(0px)" : "blur(24px)",
                        opacity: revealed ? 1 : 0,
                        transitionDelay: `${480 + i * 55}ms`,
                      }}
                    >
                      {word}
                    </span>{" "}
                  </span>
                ))}
              </span>
            </p>
          </div>

          <div className="flex md:col-span-6 md:flex-col md:items-end md:justify-end dsk:justify-center dsk:pl-6">
            <div
              className="transition-[clip-path] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                clipPath: revealed ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)",
                transitionDelay: "600ms",
              }}
            >
              <button
                type="button"
                onClick={handleScrollDown}
                className="flex h-12 w-full cursor-pointer items-center justify-between gap-4 overflow-hidden pt-2 pr-6 md:w-auto md:justify-center text-[#199DC7] hover:text-[#E24C4A] transition-colors"
              >
                <span className="text-sm font-medium leading-6">Scroll Down</span>
                <div className="size-5 shrink-0 dsk:size-6">
                  <RiveCanvas src="/hero/drone_scroll_animation.riv" className="size-full" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
