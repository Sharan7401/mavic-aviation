"use client";

import React, { useEffect, useRef, useState } from "react";
import { ScrambleText, SplitRevealText } from "./ui/TextAnimations";

const CAPABILITIES = [
  {
    id: "accuracy",
    tab: "Accuracy",
    stat: "Millimeter-level",
    desc: "Millimeter-level accuracy for reliable data across aerial mapping, wind turbines, and solar panel inspections.",
    image: "/capabilities/scan.webp",
  },
  {
    id: "efficiency",
    tab: "DaaS Model",
    stat: "Zero CapEx",
    desc: "Enhance operational efficiency without investing in hardware, software, and analytics using Drone-as-a-Service.",
    image: "/capabilities/connection.webp",
  },
  {
    id: "scalability",
    tab: "Scalability",
    stat: "Air · Sea · Subsea",
    desc: "From surface to water and air, our solutions scale effortlessly with mitigated operational risks.",
    image: "/capabilities/compactness.webp",
  },
];

export function CapabilitiesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const manualLockRef = useRef<number>(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const onScroll = () => {
      if (Date.now() < manualLockRef.current) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = Math.max(0, Math.min(1, -rect.top / total));
      if (raw < 0.34) setActiveIndex(0);
      else if (raw < 0.68) setActiveIndex(1);
      else setActiveIndex(2);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSelect = (idx: number) => {
    manualLockRef.current = Date.now() + 900;
    setActiveIndex(idx);
  };

  const current = CAPABILITIES[activeIndex];

  return (
    <section id="capabilities" className="relative border-[#199DC7]/24 border-t bg-[#FFFFFF]">
      <div
        ref={sectionRef}
        id="capabilities-section"
        className="relative h-(--cap-pin-h-m) dsk:h-(--cap-pin-h)"
        style={
          {
            "--cap-pin-h-m": "450svh",
            "--cap-pin-h": "680svh",
          } as React.CSSProperties
        }
      >
        <div className="sticky top-[76px] flex h-[calc(100svh-76px)] flex-col overflow-hidden px-2 pb-4 md:px-4 dsk:px-6 dsk:pb-0">
          <div className="flex shrink-0 flex-col items-end gap-3 pt-4 pb-4 dsk:flex-row dsk:items-start dsk:justify-between dsk:gap-6 dsk:pt-6 dsk:pb-12">
            <h2 className="order-last w-full font-light tracking-[-4px] md:tracking-[-8px] dsk:order-0 dsk:w-auto dsk:max-w-[1600px] dsk:whitespace-nowrap dsk:tracking-[-13px] text-[min(80px,9svh)] leading-[1em] md:text-[min(120px,13svh)] md:leading-[1em] dsk:text-[min(240px,27svh)] dsk:leading-[0.917em]">
              <SplitRevealText text="DaaS" />
            </h2>
            <div className="order-first flex h-8 shrink-0 items-center justify-center rounded-3xl border border-[#E24C4A]/40 px-4 dsk:order-0">
              <span className="text-center font-mono text-[#E24C4A] text-ui leading-6">5</span>
            </div>
          </div>

          <div className="flex min-h-0 flex-1 flex-col border-[#199DC7]/24 pt-1 tab:grid tab:grid-cols-12 tab:grid-rows-[1fr_auto_auto_1fr] tab:gap-0 tab:pt-2 dsk:grid dsk:grid-cols-12 dsk:gap-0 dsk:border-t dsk:pt-0">
            {/* Left Tabs */}
            <div className="shrink-0 border-b border-[#199DC7]/24 pb-4 tab:col-start-1 tab:col-end-6 tab:row-start-2 tab:pr-6 dsk:col-start-1 dsk:col-end-4 dsk:row-start-1 dsk:h-full dsk:border-b-0 dsk:pb-0">
              <div className="flex flex-col dsk:h-full dsk:justify-between dsk:py-6 dsk:pr-6">
                <div
                  aria-hidden="true"
                  className="hidden justify-end pb-6 dsk:flex dsk:justify-start dsk:pb-0 dsk:opacity-0"
                >
                  <span className="font-mono text-xs uppercase tracking-wide text-[#E24C4A]">
                    [ advantages ]
                  </span>
                </div>

                <nav className="flex flex-col dsk:flex-1 dsk:justify-center">
                  {CAPABILITIES.map((cap, idx) => {
                    const isActive = idx === activeIndex;
                    const diff = Math.abs(idx - activeIndex);
                    const navScale = isActive ? 1 : diff === 1 ? 0.9 : 0.8;
                    const navOpacity = isActive ? 1 : diff === 1 ? 0.28 : 0.14;
                    const navScaleDsk = isActive ? 1 : 0.7142857142857143;
                    const navOpacityDsk = isActive ? 1 : 0.32;
                    const navRowY = isActive ? "0px" : "8px";

                    return (
                      <button
                        key={cap.id}
                        type="button"
                        onClick={() => handleSelect(idx)}
                        style={
                          {
                            "--nav-scale": navScale,
                            "--nav-opacity": navOpacity,
                            "--nav-y": "0px",
                            "--nav-scale-dsk": navScaleDsk,
                            "--nav-opacity-dsk": navOpacityDsk,
                            "--nav-row-y": navRowY,
                          } as React.CSSProperties
                        }
                        className="block w-full cursor-pointer py-1 text-left transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] dsk:h-16 dsk:translate-y-(--nav-row-y) dsk:py-0"
                      >
                        <span className="block origin-left font-light text-[32px] leading-none tracking-[-1px] text-[#199DC7] opacity-(--nav-opacity) transition-[scale,translate,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] scale-(--nav-scale) translate-y-(--nav-y) md:text-[40px] dsk:text-[min(56px,3.6vw)] dsk:leading-[64px] dsk:tracking-[-1.4px] dsk:opacity-(--nav-opacity-dsk) dsk:scale-(--nav-scale-dsk) dsk:translate-y-0">
                          <ScrambleText text={cap.tab} triggerOnHover />
                        </span>
                      </button>
                    );
                  })}
                </nav>

                <span className="font-mono text-xs uppercase tracking-wide text-[#E24C4A] hidden dsk:block">
                  [ <ScrambleText text="advantages" /> ]
                </span>
              </div>
            </div>

            {/* Right Stats */}
            <div className="shrink-0 pt-4 tab:col-start-1 tab:col-end-6 tab:row-start-3 tab:pr-6 dsk:col-start-10 dsk:col-end-13 dsk:row-start-1 dsk:h-full dsk:pt-0">
              <div className="flex flex-col dsk:h-full dsk:justify-between dsk:px-6 dsk:py-6">
                <span
                  aria-hidden="true"
                  className="hidden self-end font-mono text-xs uppercase tracking-wide text-[#E24C4A] dsk:block opacity-0"
                >
                  [ daas ]
                </span>

                <div className="flex flex-col gap-2 dsk:flex-1 dsk:justify-center dsk:gap-4">
                  <span className="inline font-light text-[32px] leading-none tracking-[-1px] text-[#199DC7] md:text-[40px] md:tracking-[-1.6px] dsk:text-[48px] dsk:leading-[56px] dsk:tracking-[-2.8px]">
                    <SplitRevealText key={current.stat} text={current.stat} activeColor="#199DC7" immediate />
                  </span>
                  <span className="inline min-h-[72px] font-light leading-6 tracking-[-0.2px] text-[#1A252C] dsk:min-h-[112px] dsk:text-[20px] dsk:leading-7 dsk:tracking-[-0.4px]">
                    <SplitRevealText key={current.desc} text={current.desc} activeColor="#1A252C" immediate />
                  </span>
                </div>

                <span className="hidden self-end font-mono text-xs uppercase tracking-wide text-[#E24C4A] dsk:block">
                  [ <ScrambleText text="daas" /> ]
                </span>
              </div>
            </div>

            {/* Center Visual */}
            <div className="flex w-full items-center justify-center min-h-0 flex-1 pt-4 tab:col-start-6 tab:col-end-13 tab:row-start-1 tab:row-end-5 tab:pt-0 dsk:col-start-4 dsk:col-end-10 dsk:row-start-1 dsk:h-full dsk:pt-0">
              <div
                id="capabilities-visual"
                className="relative h-full w-full overflow-hidden dsk:max-h-[960px] dsk:max-w-[1256px]"
                style={{ backgroundColor: "#F4FAFC" }}
              >
                {CAPABILITIES.map((cap, idx) => (
                  <img
                    key={cap.id}
                    src={cap.image}
                    alt={cap.tab}
                    className="absolute inset-0 size-full object-cover object-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      opacity: idx === activeIndex ? 1 : 0,
                      transform: idx === activeIndex ? "scale(1)" : "scale(1.04)",
                    }}
                  />
                ))}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 md:hidden"
                  style={{
                    backgroundImage:
                      "linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0) 16%, rgba(255,255,255,0) 84%, #ffffff 100%)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
