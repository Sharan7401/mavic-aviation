"use client";

import React, { useState } from "react";
import { ScrambleText, SplitRevealText } from "./ui/TextAnimations";

interface SolutionTab {
  id: string;
  title: string;
  p1: string;
  p2: string;
  video: string;
  ariaLabel: string;
  specs: {
    domain: string;
    deliverable: string;
    precision: string;
    deployment: string;
    platform: string;
    coverage: string;
  };
  tags: string[];
}

const SOLUTIONS: SolutionTab[] = [
  {
    id: "aerial",
    title: "Aerial Mapping",
    p1: "Aerial mapping and inspections combine cutting-edge technology with advanced data analysis to provide accurate and efficient solutions for various industries.",
    p2: "From wind turbines and solar panels to large-scale infrastructure, our aerial surveys deliver millimeter-level accuracy.",
    video: "/solutions/energy.mp4",
    ariaLabel: "Aerial mapping and solar farm inspection",
    specs: {
      domain: "Air",
      deliverable: "Orthomosaics",
      precision: "Millimeter-level",
      deployment: "Rapid",
      platform: "Multi-Rotor UAV",
      coverage: "Large-Scale",
    },
    tags: ["Aerial Mapping", "Wind Turbines", "Solar Panels", "Asset Monitoring"],
  },
  {
    id: "hydrographic",
    title: "Hydrographic",
    p1: "Our high-resolution hydrographic surveys deliver precise and comprehensive insights into underwater and coastal environments.",
    p2: "Engineered for ports, harbors, inland waterways, and coastal engineering projects requiring reliable bathymetric data.",
    video: "/solutions/infrastructure.mp4",
    ariaLabel: "Hydrographic survey of coastal and dam spillway",
    specs: {
      domain: "Surface",
      deliverable: "Bathymetry",
      precision: "High-Res",
      deployment: "Coastal & Inland",
      platform: "Hydrographic USV",
      coverage: "Waterways",
    },
    tags: ["Hydrographic Surveys", "Coastal Mapping", "Ports", "Bathymetry"],
  },
  {
    id: "underwater",
    title: "Underwater",
    p1: "Our underwater visual inspection services offer unparalleled expertise and precision for assessing submerged structures and environments.",
    p2: "Eliminating diver risk while capturing high-clarity visual records of submerged hulls, piers, pipelines, and marine infrastructure.",
    video: "/solutions/industry.mp4",
    ariaLabel: "Underwater visual inspection operations",
    specs: {
      domain: "Subsea",
      deliverable: "Visual Audit",
      precision: "HD / 4K",
      deployment: "Submerged",
      platform: "Commercial ROV",
      coverage: "Structures",
    },
    tags: ["Underwater ROV", "Marine Piers", "Submerged Assets", "Visual Inspection"],
  },
  {
    id: "daas",
    title: "DaaS",
    p1: "Unlock the full potential of drone technology without the burden of ownership costs. Mavic Aviation’s Drone as a Service (DaaS) model empowers businesses to achieve maximum operational efficiency.",
    p2: "We integrate advanced drone hardware, intelligent software, and analytics to deliver tailored DaaS solutions across air, surface, and water.",
    video: "/solutions/geospatial.mp4",
    ariaLabel: "Drone-as-a-Service operations",
    specs: {
      domain: "End-to-End",
      deliverable: "Analytics",
      precision: "Turnkey",
      deployment: "Scalable",
      platform: "Managed Fleet",
      coverage: "Zero CapEx",
    },
    tags: ["Data Processing", "Law Enforcement", "Asset Surveillance", "Zero CapEx"],
  },
];

export function SolutionsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SOLUTIONS[activeIndex];

  const rows = [
    [
      { label: "Domain", val: current.specs.domain },
      { label: "Deliverable", val: current.specs.deliverable },
    ],
    [
      { label: "Precision", val: current.specs.precision },
      { label: "Deployment", val: current.specs.deployment },
    ],
    [
      { label: "Platform", val: current.specs.platform },
      { label: "Scope", val: current.specs.coverage },
    ],
  ];

  return (
    <section
      id="solutions"
      className="relative flex flex-col items-center bg-[#FFFFFF] px-2 pb-16 md:px-4 dsk:px-6 dsk:pt-[200px]"
    >
      <div className="flex w-full flex-col items-end gap-10 border-t border-[#199DC7]/24 pt-12 pb-6 dsk:flex-row dsk:items-start dsk:justify-between dsk:gap-0 dsk:pt-30 dsk:pb-20">
        <h2
          id="solutions-title"
          className="order-last w-full font-light text-[80px] leading-[80px] tracking-[-4px] md:text-[120px] md:leading-[120px] md:tracking-[-8px] dsk:order-0 dsk:w-auto dsk:max-w-[1600px] dsk:whitespace-nowrap dsk:tracking-[-13px] dsk:text-[240px] dsk:leading-[220px]"
        >
          <SplitRevealText text="Services" />
        </h2>
        <div className="order-first flex h-8 shrink-0 items-center justify-center rounded-3xl border border-[#E24C4A]/40 px-4 dsk:order-0">
          <span className="text-center font-mono text-[#E24C4A] text-ui leading-6">4</span>
        </div>
      </div>

      <div className="flex w-full flex-col dsk:gap-8">
        <nav className="sticky top-16 z-10 w-full overflow-x-auto border-[#199DC7]/24 border-b bg-[#FFFFFF] [scrollbar-width:none] md:pt-4 dsk:static dsk:border-b-0 dsk:overflow-visible dsk:bg-transparent dsk:pt-0 [&::-webkit-scrollbar]:hidden">
          <div className="flex w-max items-center gap-4 py-4 dsk:w-full dsk:gap-12 dsk:py-0">
            {SOLUTIONS.map((tab, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative shrink-0 cursor-pointer whitespace-nowrap font-light text-[24px] leading-8 tracking-[-0.4px] transition-colors dsk:text-[56px] dsk:leading-[64px] dsk:tracking-[-1.4px] ${
                    isActive ? "text-[#199DC7]" : "text-[#199DC7]/32 hover:text-[#199DC7]/64"
                  }`}
                >
                  <ScrambleText text={tab.title} triggerOnHover />
                  {isActive && (
                    <span className="absolute right-0 -bottom-0.5 left-0 h-px bg-[#E24C4A] dsk:h-[3px] dsk:-bottom-1.5" />
                  )}
                </button>
              );
            })}
          </div>
        </nav>

        <div className="flex w-full flex-col gap-12 border-[#199DC7]/24 pt-8 md:flex-row dsk:grid dsk:grid-cols-12 dsk:gap-0 dsk:border-t dsk:pt-0">
          <div className="contents md:flex md:flex-1 md:flex-col md:gap-12 dsk:col-[1/span_5] dsk:h-[720px] dsk:justify-between dsk:gap-0 dsk:pt-16">
            <span className="block order-1 w-full pr-6 font-light leading-7 tracking-[-0.2px] text-[#1A252C] md:order-0 dsk:pr-0 dsk:text-[28px] dsk:leading-8 dsk:tracking-[-0.8px]">
              <span className="block">
                <SplitRevealText text={current.p1} activeColor="#199DC7" immediate />
              </span>
              <span className="block mt-7 dsk:mt-8">
                <SplitRevealText text={current.p2} activeColor="#1A252C" immediate />
              </span>
            </span>

            <div className="order-3 w-full md:order-0">
              <div className="flex w-full flex-col dsk:gap-y-6">
                {rows.map((pair, rIdx) => (
                  <div
                    key={rIdx}
                    className="grid w-full grid-cols-2 dsk:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
                  >
                    <div
                      className={`flex flex-col justify-center whitespace-nowrap border-[#199DC7]/24 border-t h-[82px] ${
                        rIdx === rows.length - 1 ? "border-b" : "dsk:border-b"
                      }`}
                    >
                      <span className="font-mono text-[12px] leading-6 text-[#E24C4A] uppercase">
                        {pair[0].label}
                      </span>
                      <span className="font-light text-[24px] md:text-[32px] leading-10 tracking-[-0.8px] text-[#199DC7]">
                        {pair[0].val}
                      </span>
                    </div>

                    <div
                      className={`relative border-[#199DC7]/24 border-t h-[82px] ${
                        rIdx === rows.length - 1 ? "border-b" : "dsk:border-b"
                      }`}
                    >
                      <div className="relative flex h-full flex-col justify-center p-2">
                        <span className="whitespace-nowrap font-mono text-[12px] leading-6 text-[#E24C4A] uppercase">
                          {pair[1].label}
                        </span>
                        <span className="font-light text-[24px] md:text-[32px] leading-10 tracking-[-0.8px] text-[#199DC7]">
                          {pair[1].val}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="contents md:flex md:flex-1 md:flex-col md:items-end md:gap-6 dsk:col-[7/span_6] dsk:items-stretch dsk:gap-0">
            <div className="relative order-2 aspect-video w-full md:order-0 md:aspect-auto md:h-[512px] dsk:h-[720px]">
              <div className="absolute inset-0 overflow-hidden bg-[#FFFFFF] border border-[#199DC7]/15">
                <video
                  key={current.video}
                  aria-label={current.ariaLabel}
                  autoPlay
                  loop
                  muted
                  playsInline
                  src={current.video}
                  className="size-full object-cover"
                />
              </div>
            </div>

            <div className="order-4 flex w-full items-center gap-2 overflow-hidden max-md:overflow-x-auto max-md:overscroll-x-contain max-md:[scrollbar-width:none] md:order-0 md:items-start md:justify-end dsk:justify-end dsk:py-6 max-md:[&::-webkit-scrollbar]:hidden">
              {current.tags.map((tag) => (
                <div
                  key={tag}
                  className="flex h-8 shrink-0 items-center justify-center rounded-3xl border border-[#199DC7]/30 px-3"
                >
                  <span className="font-mono text-[12px] leading-6 text-[#199DC7] uppercase">
                    {tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
