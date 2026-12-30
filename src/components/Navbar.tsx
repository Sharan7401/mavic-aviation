"use client";

import React, { useEffect, useState } from "react";
import { ScrambleText } from "./ui/TextAnimations";

const NAV_LINKS = [
  { label: "About", href: "#gear" },
  { label: "Services", href: "#solutions" },
  { label: "DaaS", href: "#capabilities" },
  { label: "Platform", href: "#software" },
  { label: "Contact", href: "#contact-footer" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [istTime, setIstTime] = useState<{ hours: string; minutes: string; period: string }>({
    hours: "12",
    minutes: "00",
    period: "pm",
  });

  useEffect(() => {
    setMounted(true);
    const updateClock = () => {
      const now = new Date();
      const istMs = now.getTime() + 5.5 * 60 * 60 * 1000;
      const ist = new Date(istMs);
      const h24 = ist.getUTCHours();
      const m = ist.getUTCMinutes();
      const period = h24 >= 12 ? "pm" : "am";
      const h12 = h24 % 12 || 12;
      setIstTime({
        hours: String(h12).padStart(2, "0"),
        minutes: String(m).padStart(2, "0"),
        period,
      });
    };
    updateClock();
    const id = window.setInterval(updateClock, 15000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <nav
      id="site-nav"
      className="fixed top-0 left-0 right-0 z-130 bg-[#FFFFFF] grid grid-cols-12 items-start p-6 overflow-hidden border-b border-[#199DC7]/12"
      style={{
        height: menuOpen ? "244px" : "76px",
        clipPath: mounted ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)",
        transition:
          "clip-path 700ms cubic-bezier(0.22,1,0.36,1), height 500ms cubic-bezier(0.22,1,0.36,1)",
      }}
    >
      <div className="col-span-6 flex gap-4 items-center">
        <a href="#hero" className="flex items-center gap-3 cursor-pointer">
          <img
            alt="Mavic Aviation"
            src="/images/mavic-logo.png"
            className="h-7 w-auto object-contain shrink-0"
          />
        </a>
        <div className="max-lg:hidden w-1 h-1 bg-[#E24C4A]" />
        <p className="max-lg:hidden text-[#199DC7]/80 text-sm leading-6">
          Aerial · Hydrographic · Underwater
        </p>
      </div>

      <div className="col-span-4 flex items-center justify-between pl-4 pr-8">
        <p className="max-lg:hidden text-[#199DC7]/70 text-sm leading-7">
          Pondicherry, India
        </p>
        <p className="max-lg:hidden text-[#199DC7]/70 text-sm leading-7">
          <span>
            IST {istTime.hours}
            <span className="colon-blink text-[#E24C4A]">:</span>
            {istTime.minutes} {istTime.period}
          </span>
        </p>
      </div>

      <div className="absolute top-6 right-6 flex items-start">
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex lowercase cursor-pointer items-center justify-center w-16 bg-[#199DC7]/10 text-[#199DC7] hover:bg-[#E24C4A] hover:text-[#FFFFFF] transition-colors text-sm font-medium leading-6 overflow-hidden shrink-0"
          style={{
            marginLeft: "auto",
            height: menuOpen ? "196px" : "28px",
          }}
        >
          <ScrambleText text={menuOpen ? "close" : "menu"} triggerOnHover />
        </button>

        <div
          className="group flex flex-col items-end overflow-hidden shrink-0 transition-[width,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            width: menuOpen ? "180px" : "0px",
            paddingLeft: menuOpen ? "24px" : "0px",
          }}
        >
          <div className="flex flex-col items-end gap-2 pt-0.5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-xl leading-8 tracking-[-0.4px] text-[#199DC7] hover:text-[#E24C4A] font-light transition-colors duration-200 whitespace-nowrap"
              >
                <ScrambleText text={item.label} triggerOnHover />
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
