"use client";

import React from "react";
import { ScrambleText, SplitRevealText } from "./ui/TextAnimations";

const SERVICES_LIST = [
  "Aerial Mapping & Inspections",
  "High-Resolution Hydrographic Surveys",
  "Underwater Visual Inspection Services",
  "Data Processing & Analytics",
  "Law Enforcement Support",
  "Asset Surveillance & Monitoring",
];

const CONTACT_ITEMS = [
  { label: "+91 90922 32225", href: "tel:+919092232225" },
  { label: "admin@mavicaviation.com", href: "mailto:admin@mavicaviation.com" },
  { label: "director@mavicaviation.com", href: "mailto:director@mavicaviation.com" },
  { label: "21A, Lawspet Main Road, Pudupet, Puducherry – 605 008", href: "#contact-footer" },
];

export function Footer() {
  return (
    <footer
      id="contact-footer"
      className="flex w-full flex-col bg-[#FFFFFF] px-2 pb-10 md:px-4 md:pb-4 dsk:px-6 dsk:pb-0"
    >
      <div className="flex w-full flex-col border-t border-[#199DC7]/24 dsk:h-[550px] dsk:justify-between dsk:py-16">
        <div className="flex flex-col gap-6 pt-6 md:grid md:grid-cols-2 md:items-start md:gap-0 md:pt-16 dsk:pt-0">
          <div className="mr-6 flex flex-col gap-8 md:gap-12">
            <img
              alt="Mavic Aviation"
              src="/images/mavic-logo.png"
              className="h-8 w-auto object-contain self-start shrink-0 order-1 md:hidden"
            />
            <span className="inline order-2 md:order-0 whitespace-pre-line font-light text-[18px] text-[#199DC7] leading-6 tracking-[-0.3px] md:text-[20px] md:leading-7 md:tracking-[-0.4px] dsk:text-[24px] dsk:leading-8 dsk:tracking-[-0.8px]">
              <SplitRevealText
                text={"Mapping the Future, One Flight at a Time.\nFounded 2020 · Pondicherry, India."}
                activeColor="#199DC7"
              />
            </span>
            <img
              alt="Mavic Aviation"
              src="/images/mavic-logo.png"
              className="h-8 w-auto object-contain self-start shrink-0 hidden md:block dsk:hidden"
            />
          </div>

          <div className="flex flex-col gap-5 md:gap-8 dsk:w-114">
            <span className="inline whitespace-pre-line font-light text-[18px] text-[#1A252C] leading-6 tracking-[-0.3px] md:text-[20px] md:leading-7 md:tracking-[-0.4px] dsk:text-[24px] dsk:leading-8 dsk:tracking-[-0.8px]">
              <SplitRevealText
                text="We are always ready to help you and answer your questions."
                activeColor="#1A252C"
              />
            </span>

            <a
              href="mailto:admin@mavicaviation.com?subject=Mavic%20Aviation%20Enquiry"
              className="group relative isolate flex h-12 w-full items-center justify-center overflow-hidden bg-[#199DC7] px-4 py-2 font-medium text-ui leading-6 text-[#FFFFFF] md:h-auto md:px-8 md:py-3 md:text-[14px] dsk:w-auto dsk:self-start"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-right scale-x-0 bg-[#E24C4A] transition-transform duration-500 ease-out group-hover:origin-left group-hover:scale-x-100"
              />
              <span className="relative">
                <ScrambleText text="Get in Touch" triggerOnHover />
              </span>
            </a>
          </div>
        </div>

        <div className="flex items-end pt-10 pb-8 md:pt-16 md:pb-16 dsk:pt-0 dsk:pb-0">
          <div className="hidden flex-1 dsk:block">
            <img
              alt="Mavic Aviation"
              src="/images/mavic-logo.png"
              className="h-10 w-auto object-contain shrink-0"
            />
          </div>

          <div className="flex w-full flex-1 text-[#1A252C] text-mobile-body tracking-[-0.4px]">
            <div className="flex flex-1 flex-col gap-6 md:gap-12 dsk:justify-between dsk:gap-4">
              <p className="w-full leading-7 text-[#199DC7]">Services</p>
              <div className="flex w-full flex-col gap-2 leading-5">
                {SERVICES_LIST.map((item) => (
                  <ScrambleText key={item} text={item} triggerOnHover />
                ))}
              </div>
            </div>

            <div className="flex flex-1 flex-col gap-6 md:gap-12 dsk:justify-between dsk:gap-4">
              <p className="w-full leading-7 text-[#E24C4A]">Contact</p>
              <div className="flex w-full flex-col gap-2 leading-5">
                {CONTACT_ITEMS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="hover:text-[#199DC7] transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex w-full flex-col gap-4 border-t border-[#199DC7]/24 py-4 md:gap-6 dsk:flex-row dsk:items-start dsk:gap-0">
        <div className="dsk:flex-1">
          <p className="text-pretty font-mono text-[12px] leading-4 text-[#199DC7]/80 dsk:pr-24">
            Terms of Use · Privacy Policy · Environmental Policy (Pending publication)
          </p>
        </div>
        <div className="flex flex-col gap-4 md:flex-row md:gap-0 dsk:w-full dsk:flex-1">
          <p className="font-mono text-[12px] leading-4 text-[#199DC7]/80 md:flex-1">
            © 2026 Mavic Aviation. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
