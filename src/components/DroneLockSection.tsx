"use client";

import React, { useEffect, useRef, useState } from "react";
import { RiveCanvas, ScrambleText } from "./ui/TextAnimations";

const SPECS = [
  { value: "Aerial", label: "MAPPING & INSPECTIONS", riv: "/gear/gear-anims/gear-anim-01.riv" },
  { value: "Surface", label: "HYDROGRAPHIC SURVEYS", riv: "/gear/gear-anims/gear-anim-02.riv" },
  { value: "Underwater", label: "VISUAL INSPECTIONS", riv: "/gear/gear-anims/gear-anim-03.riv" },
];

export function DroneLockSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [activeSpec, setActiveSpec] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = Math.max(0, Math.min(1, -rect.top / total));
      setProgress(raw);
      if (raw < 0.38) setActiveSpec(0);
      else if (raw < 0.72) setActiveSpec(1);
      else setActiveSpec(2);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const arcVisible = progress > 0.03;
  const dashProgress = Math.min(1, progress * 2.5);

  return (
    <section
      ref={sectionRef}
      id="drone-lock"
      style={{ "--stats-section-h": "390vh" } as React.CSSProperties}
      className="relative bg-[#FFFFFF] max-lg:px-2 max-lg:pt-[20vh] lg:h-(--stats-section-h) lg:mb-[calc(250px-34vh)]"
    >
      <div className="lg:sticky lg:top-0 lg:h-screen lg:px-6 lg:pt-[66vh]">
        <div
          id="gear-dome"
          className="relative grid grid-cols-12 border-y border-[#199DC7]/24 max-lg:flex max-lg:flex-col max-lg:border-b-0 max-lg:pt-16"
        >
          {/* Desktop Arc */}
          <svg
            id="gear-dome-arc"
            width="954"
            height="477"
            viewBox="0 0 954 477"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 h-auto w-[clamp(480px,48vw,880px)] max-w-none max-lg:hidden"
          >
            <path
              d="M0.5 477 A 476.5 476.5 0 0 1 477 0.5"
              stroke="#199DC7"
              strokeOpacity="0.3"
              strokeWidth="1"
              pathLength={1}
              strokeDasharray={`${dashProgress} 1`}
              strokeDashoffset="0"
            />
            <path
              d="M953.5 477 A 476.5 476.5 0 0 0 477 0.5"
              stroke="#199DC7"
              strokeOpacity="0.3"
              strokeWidth="1"
              pathLength={1}
              strokeDasharray={`${dashProgress} 1`}
              strokeDashoffset="0"
            />
            <g
              style={{
                transform: `rotate(${activeSpec * 60}deg)`,
                transformOrigin: "477px 477px",
                transition: "transform 700ms cubic-bezier(0.22,1,0.36,1)",
              }}
            >
              <circle
                cx="477"
                cy="477"
                r="427"
                stroke="#199DC7"
                strokeOpacity="0.24"
                strokeWidth="8"
                strokeDasharray="1 110.786"
                opacity={arcVisible ? 1 : 0}
                style={{ transition: "opacity 500ms ease" }}
              />
              <line x1="477" y1="58" x2="477" y2="42" stroke="#E24C4A" strokeOpacity="0.6" strokeWidth="2.5" opacity={arcVisible ? 1 : 0} />
              <line x1="839.86" y1="267.5" x2="853.72" y2="259.5" stroke="#E24C4A" strokeOpacity="0.6" strokeWidth="2.5" opacity={arcVisible ? 1 : 0} />
              <line x1="114.14" y1="267.5" x2="100.28" y2="259.5" stroke="#E24C4A" strokeOpacity="0.6" strokeWidth="2.5" opacity={arcVisible ? 1 : 0} />
            </g>
            <g
              style={{
                transform: `rotate(${activeSpec * 60}deg)`,
                transformOrigin: "477px 477px",
                transition: "transform 700ms cubic-bezier(0.22,1,0.36,1)",
              }}
            >
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <g key={deg} transform={`rotate(${deg} 477 477)`}>
                  <path
                    d="M469.938 2.5241C469.528 1.85783 470.007 1 470.79 1H483.21C483.993 1 484.472 1.85783 484.062 2.5241L477.852 12.6161C477.461 13.2506 476.539 13.2506 476.148 12.6161L469.938 2.5241Z"
                    fill="#199DC7"
                    fillOpacity="0.35"
                    opacity={arcVisible ? 1 : 0}
                  />
                </g>
              ))}
            </g>
          </svg>

          {/* Mobile Arc */}
          <svg
            id="gear-dome-arc-mobile"
            width="390"
            height="194"
            viewBox="0 0 390 194"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 h-auto w-[92vw] max-w-[420px] hidden max-lg:block"
          >
            <path
              d="M35.428 195 A 159.572 159.572 0 0 1 195 35.428"
              stroke="#199DC7"
              strokeOpacity="0.3"
              strokeWidth="0.855615"
              pathLength={1}
              strokeDasharray="1 1"
            />
            <path
              d="M354.572 195 A 159.572 159.572 0 0 0 195 35.428"
              stroke="#199DC7"
              strokeOpacity="0.3"
              strokeWidth="0.855615"
              pathLength={1}
              strokeDasharray="1 1"
            />
          </svg>

          {/* Center Rive Badge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 flex size-[clamp(67px,6.68vw,120px)] max-lg:size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center transition-opacity duration-500"
            style={{ opacity: arcVisible ? 1 : 0 }}
          >
            <div className="absolute inset-0 rounded-full border border-[#199DC7]/30 bg-[#FFFFFF]" />
            <span className="absolute bottom-full left-1/2 mb-2 block -translate-x-1/2 overflow-hidden whitespace-nowrap px-3">
              <span className="block text-[#E24C4A] text-xs font-mono leading-6">
                [ <ScrambleText text="MAVIC" /> ]
              </span>
            </span>
            <div className="absolute inset-px overflow-hidden rounded-full">
              {SPECS.map((spec, idx) => (
                <div
                  key={spec.label}
                  className="absolute inset-0 size-full transition-opacity duration-300"
                  style={{ opacity: activeSpec === idx ? 1 : 0 }}
                >
                  <RiveCanvas src={spec.riv} className="size-full" />
                </div>
              ))}
            </div>
          </div>

          {/* 3 Spec Columns */}
          {SPECS.map((spec, idx) => {
            const isActive = activeSpec === idx;
            const orderClass =
              idx === 0
                ? "max-lg:order-3"
                : idx === 1
                ? "max-lg:order-1 border-x border-[#199DC7]/24 px-6 max-lg:border-x-0 max-lg:px-0 max-lg:border-b max-lg:border-[#199DC7]/24"
                : "max-lg:order-2 max-lg:border-b max-lg:border-[#199DC7]/24";

            return (
              <div
                key={spec.label}
                onClick={() => setActiveSpec(idx)}
                className={`col-span-4 flex flex-col items-center justify-center gap-2 h-62 cursor-pointer max-lg:flex-row max-lg:items-end max-lg:justify-between max-lg:h-auto max-lg:gap-0 max-lg:py-6 ${orderClass}`}
              >
                <span
                  className={`block overflow-hidden px-3 -mx-3 transition-colors duration-500 ${
                    isActive ? "text-[#199DC7]" : "text-[#199DC7] lg:text-[#199DC7]/24"
                  }`}
                >
                  <p className="text-figure font-light leading-14 tracking-tighter max-lg:text-[40px] max-lg:leading-12 max-lg:tracking-[-1.8px]">
                    <ScrambleText text={spec.value} triggerOnHover />
                  </p>
                </span>
                <span
                  className={`block overflow-hidden px-3 -mx-3 transition-colors duration-500 ${
                    isActive ? "text-[#E24C4A]" : "text-[#E24C4A] lg:text-[#199DC7]/24"
                  }`}
                >
                  <span className="block text-xs font-mono uppercase leading-6">
                    [ <ScrambleText text={spec.label} triggerOnHover /> ]
                  </span>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
