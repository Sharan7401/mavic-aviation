"use client";

import React from "react";
import { ScrambleText, SplitRevealText } from "./ui/TextAnimations";

export function GearSection() {
  return (
    <section
      id="gear"
      className="bg-[#FFFFFF] px-6 flex flex-col items-center justify-center max-lg:px-2"
    >
      <div className="flex items-start justify-between pb-20 pt-6 w-full max-lg:flex-col max-lg:items-end max-lg:gap-6 max-lg:pb-10">
        <span className="block overflow-hidden max-lg:w-full max-lg:order-last">
          <h2 className="font-light text-[240px] tracking-[-13px] leading-[220px] max-lg:text-[80px] max-lg:leading-20 max-lg:tracking-[-4px]">
            <SplitRevealText text="About" />
          </h2>
        </span>
        <div className="border border-[#E24C4A]/40 flex items-center justify-center px-4 h-8 rounded-3xl shrink-0 max-lg:order-first">
          <span className="text-[#E24C4A] text-base font-mono leading-6 text-center">3</span>
        </div>
      </div>

      <div className="flex items-start justify-center h-100 w-full max-lg:flex-col max-lg:h-auto">
        <div className="flex-1 flex items-center pb-40 max-lg:w-full max-lg:flex-none max-lg:pb-10">
          <div className="flex items-center gap-2">
            <div className="size-1.5 shrink-0 bg-[#E24C4A]" />
            <span className="whitespace-nowrap font-mono text-[#199DC7] text-xs uppercase leading-6 tracking-wide">
              <ScrambleText text="FOUNDED 2020 · PONDICHERRY" triggerOnHover />
            </span>
          </div>
        </div>

        <div className="flex-1 grid grid-cols-6 pb-40 relative max-lg:w-full max-lg:flex-none max-lg:pb-20">
          <div className="col-span-6 font-sans font-light text-paragraph leading-10 tracking-sm max-lg:text-xl max-lg:leading-7 max-lg:tracking-[-0.2px]">
            <span className="block">
              <span className="block">
                <SplitRevealText text="Mavic Aviation is a trusted partner for commercial drone services, delivering innovative solutions with cutting-edge technology." />
              </span>
              <span className="block mt-[1em]">
                <SplitRevealText
                  text="Headquartered in Pondicherry, Tamil Nadu, we specialize in aerial surveying, mapping, inspections, and visual data processing."
                  activeColor="#1A252C"
                />
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
