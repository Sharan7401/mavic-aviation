"use client";

import React, { useEffect, useRef, useState } from "react";
import { SplitRevealText } from "./ui/TextAnimations";

const VIDEO_MAP = [
  { key: "aerial", label: "aerial mapping,", src: "/intro/video1.mp4" },
  { key: "hydrographic", label: "hydrographic surveys", src: "/intro/video2.mp4" },
  { key: "underwater", label: "underwater inspections", src: "/intro/video3.mp4" },
] as const;

export function IntroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeVideo, setActiveVideo] = useState<string>("/intro/video1.mp4");
  const [videoVisible, setVideoVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVideoVisible(true);
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="intro-section" className="bg-[#FFFFFF] px-4 dsk:px-6">
      <div className="dsk:grid dsk:grid-cols-12 border-y border-[#199DC7]/24">
        <div className="flex flex-col gap-12 py-20 dsk:col-span-6 dsk:gap-0 dsk:border-r dsk:border-[#199DC7]/24 dsk:pr-30 dsk:py-[400px]">
          <div className="relative z-10">
            <span className="flex flex-wrap gap-x-2 font-light text-[48px] leading-[56px] tracking-[-2.4px] dsk:text-[64px] dsk:leading-18">
              <span className="sr-only">
                Revolutionizing industries with aerial mapping, hydrographic surveys and underwater inspections.
              </span>
              <span aria-hidden="true" className="contents">
                <SplitRevealText text="Revolutionizing industries with" />{" "}
                <button
                  type="button"
                  data-video="/intro/video1.mp4"
                  onMouseEnter={() => setActiveVideo("/intro/video1.mp4")}
                  onClick={() => setActiveVideo("/intro/video1.mp4")}
                  className="relative inline-block z-10 cursor-pointer text-left"
                >
                  <SplitRevealText text="aerial mapping," activeColor="#E24C4A" />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-0 h-[3px] rounded-full bg-[#E24C4A] transition-[width] duration-300"
                    style={{ width: activeVideo === "/intro/video1.mp4" ? "100%" : "0%" }}
                  />
                </button>{" "}
                <button
                  type="button"
                  data-video="/intro/video2.mp4"
                  onMouseEnter={() => setActiveVideo("/intro/video2.mp4")}
                  onClick={() => setActiveVideo("/intro/video2.mp4")}
                  className="relative inline-block z-10 cursor-pointer text-left"
                >
                  <SplitRevealText text="hydrographic surveys" activeColor="#199DC7" />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-0 h-[3px] rounded-full bg-[#199DC7] transition-[width] duration-300"
                    style={{ width: activeVideo === "/intro/video2.mp4" ? "100%" : "0%" }}
                  />
                </button>{" "}
                <SplitRevealText text="and" />{" "}
                <button
                  type="button"
                  data-video="/intro/video3.mp4"
                  onMouseEnter={() => setActiveVideo("/intro/video3.mp4")}
                  onClick={() => setActiveVideo("/intro/video3.mp4")}
                  className="relative inline-block z-10 cursor-pointer text-left"
                >
                  <SplitRevealText text="underwater inspections." activeColor="#E24C4A" />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-0 h-[3px] rounded-full bg-[#E24C4A] transition-[width] duration-300"
                    style={{ width: activeVideo === "/intro/video3.mp4" ? "100%" : "0%" }}
                  />
                </button>
              </span>
            </span>
          </div>

          <div className="relative aspect-160/90 w-full mt-12 dsk:mt-16">
            <div
              className="absolute inset-0 overflow-hidden rounded-sm transition-[clip-path] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] border border-[#199DC7]/20"
              style={{
                clipPath: videoVisible ? "inset(0% 0% 0% 0%)" : "inset(0% 100% 0% 0%)",
              }}
            >
              <div
                className="size-full transition-transform duration-700"
                style={{ transform: videoVisible ? "scale(1)" : "scale(1.15)" }}
              >
                {VIDEO_MAP.map((v) => (
                  <video
                    key={v.src}
                    muted
                    loop
                    autoPlay
                    playsInline
                    src={v.src}
                    className="absolute inset-0 size-full max-w-none object-cover transition-opacity duration-500"
                    style={{ opacity: activeVideo === v.src ? 1 : 0 }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="hidden dsk:block dsk:col-span-6" />
      </div>
    </section>
  );
}
