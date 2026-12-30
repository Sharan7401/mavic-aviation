import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Waves, Radar, Database, Shield, Activity } from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Aerial mapping & inspections, high-resolution hydrographic surveys, underwater visual inspection services, and supplementary drone solutions.",
};

const CORE_SERVICES = [
  {
    id: "aerial-mapping",
    num: "01",
    title: "Aerial Mapping & Inspections",
    desc: "Aerial mapping and inspections combine cutting-edge technology with advanced data analysis to provide accurate and efficient solutions for various industries.",
    image: "/images/hero-aerial.jpg",
    Icon: Compass,
  },
  {
    id: "hydrographic-surveys",
    num: "02",
    title: "High-Resolution Hydrographic Surveys",
    desc: "Our high-resolution hydrographic surveys deliver precise and comprehensive insights into underwater and coastal environments.",
    image: "/images/hero-surface.jpg",
    Icon: Waves,
  },
  {
    id: "underwater-inspection",
    num: "03",
    title: "Underwater Visual Inspection Services",
    desc: "Our underwater visual inspection services offer unparalleled expertise and precision for assessing submerged structures and environments.",
    image: "/images/hero-underwater.jpg",
    Icon: Radar,
  },
];

const SUPPLEMENTARY_SERVICES = [
  {
    id: "data-processing",
    title: "Data Processing & Analytics",
    Icon: Database,
  },
  {
    id: "law-enforcement",
    title: "Law Enforcement Support",
    Icon: Shield,
  },
  {
    id: "asset-surveillance",
    title: "Asset Surveillance & Monitoring",
    Icon: Activity,
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-[#FFFFFF]">
      {/* Hero */}
      <section className="border-b border-slate-200 bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#199DC7]">
            Our Services
          </span>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold tracking-tight text-[#1A252C] sm:text-5xl lg:text-6xl lg:leading-[1.1]">
            Elevating Industries with Precision and Innovation
          </h1>
        </div>
      </section>

      {/* Sticky Anchor Navigation */}
      <nav
        aria-label="Service sections"
        className="sticky top-20 z-30 border-b border-slate-200 bg-[#FFFFFF]/95 backdrop-blur-sm overflow-x-auto"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6 py-3.5 text-xs font-mono uppercase tracking-wider whitespace-nowrap">
            {CORE_SERVICES.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="text-slate-600 hover:text-[#199DC7] transition-colors"
              >
                {s.title}
              </a>
            ))}
            {SUPPLEMENTARY_SERVICES.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="text-slate-500 hover:text-[#E24C4A] transition-colors"
              >
                {s.title}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Core Services */}
      <section className="border-b border-slate-200 bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#E24C4A]">
              Core Offerings
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1A252C] sm:text-4xl">
              Our Services: Redefining Aerial Excellence
            </h2>
          </div>

          <div className="space-y-16">
            {CORE_SERVICES.map(({ id, num, title, desc, image, Icon }, idx) => (
              <article
                key={id}
                id={id}
                className="scroll-mt-36 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center rounded-2xl border border-slate-200 bg-[#FFFFFF] p-6 sm:p-10"
              >
                <div
                  className={`lg:col-span-6 ${
                    idx % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 aspect-[16/10]">
                    <img
                      src={image}
                      alt={title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 space-y-5 ${
                    idx % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#199DC7]/10 text-[#199DC7]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#E24C4A]">
                      Service {num}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-[#1A252C] sm:text-3xl">
                    {title}
                  </h3>
                  <p className="text-base leading-relaxed text-slate-600">{desc}</p>

                  <div className="pt-2">
                    <Link
                      href={`/contact?subject=${encodeURIComponent(title)}`}
                      className="inline-flex items-center gap-2 rounded-md bg-[#199DC7] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#E24C4A]"
                    >
                      <span>Enquire Now</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Service Categories */}
      <section className="border-b border-slate-200 bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#199DC7]">
              Supplementary Categories
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1A252C] sm:text-4xl">
              Additional Service Categories
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {SUPPLEMENTARY_SERVICES.map(({ id, title, Icon }) => (
              <div
                key={id}
                id={id}
                className="scroll-mt-36 flex flex-col justify-between rounded-xl border border-slate-200 bg-[#FFFFFF] p-8 space-y-6"
              >
                <div className="space-y-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#E24C4A]/10 text-[#E24C4A]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1A252C]">{title}</h3>
                </div>
                <div>
                  <Link
                    href={`/contact?subject=${encodeURIComponent(title)}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#199DC7] hover:text-[#E24C4A] transition-colors"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-[#FFFFFF] p-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-[#1A252C] sm:text-3xl">
                Need a tailored surveying or inspection deployment?
              </h2>
              <p className="text-base text-slate-600">
                Speak with our team to scope your project requirements.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#E24C4A] px-7 py-3.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#199DC7]"
            >
              <span>Enquire Now</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
