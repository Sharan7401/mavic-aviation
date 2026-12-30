"use client";

import React from "react";
import { ScrambleText } from "./ui/TextAnimations";

export function LandingSection() {
  return (
    <section
      id="landing-section"
      className="relative flex h-100 w-full flex-col items-center justify-between overflow-x-clip bg-[#FFFFFF] dsk:h-175"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-40 bg-linear-to-b from-[#FFFFFF] to-transparent" />

      <div className="relative z-20 flex w-full items-center justify-between whitespace-nowrap px-6 font-mono text-[12px] text-[#199DC7] leading-6 pt-6">
        <p>
          <ScrambleText text="[ mavic aviation ]" triggerOnHover />
        </p>
        <p className="text-right text-[#E24C4A]">
          <ScrambleText text="[ PUDUCHERRY · IN ]" triggerOnHover />
        </p>
      </div>

      <div className="relative z-20 flex w-full items-center justify-between whitespace-nowrap px-6 font-mono text-[12px] text-[#199DC7] leading-6 pb-6">
        <p>
          <ScrambleText text="[ mavic aviation ]" triggerOnHover />
        </p>
        <p className="text-right text-[#E24C4A]">
          <ScrambleText text="[ PUDUCHERRY · IN ]" triggerOnHover />
        </p>
      </div>
    </section>
  );
}
