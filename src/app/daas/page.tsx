import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Waves, Radar } from "lucide-react";

export const metadata: Metadata = {
  title: "Drone-as-a-Service (DaaS)",
  description:
    "Unlock the full potential of drone technology without ownership costs with Mavic Aviation's Drone-as-a-Service (DaaS) model.",
};

const DAAS_BENEFITS = [
  {
    num: "01",
    title: "Minimized Upfront Investment",
    desc: "Forget the heavy capital expenditure on purchasing drones, hiring skilled pilots, or investing in complex software platforms.",
  },
  {
    num: "02",
    title: "Effortless Scalability",
    desc: "As your business grows, so do your operational needs. Our DaaS solutions are designed to scale with you effortlessly.",
  },
  {
    num: "03",
    title: "Access to Drone-Tech Expertise",
    desc: "Benefit from the knowledge and experience of drone technology specialists.",
  },
  {
    num: "04",
    title: "Mitigated Operational Risks",
    desc: "Drone operations can pose financial, safety, and regulatory risks if not managed properly.",
  },
  {
    num: "05",
    title: "Tailored Solutions for Every Industry",
    desc: "No two businesses are the same, and neither are their drone requirements.",
  },
];

const DAAS_INDUSTRIES = [
  {
    title: "Aerial Mapping & Inspections",
    href: "/services#aerial-mapping",
    image: "/images/hero-aerial.jpg",
    Icon: Compass,
  },
  {
    title: "High-Resolution Hydrographic Surveys",
    href: "/services#hydrographic-surveys",
    image: "/images/hero-surface.jpg",
    Icon: Waves,
  },
  {
    title: "Underwater Visual Inspection Services",
    href: "/services#underwater-inspection",
    image: "/images/hero-underwater.jpg",
    Icon: Radar,
  },
];

export default function DaasPage() {
  return (
    <div className="bg-[#FFFFFF]">
      {/* Hero */}
      <section className="border-b border-slate-200 bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#199DC7]">
            Drone as a Service (DaaS)
          </span>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold tracking-tight text-[#1A252C] sm:text-5xl lg:text-6xl lg:leading-[1.1]">
            Revolutionizing Operations with Mavic Aviation
          </h1>
        </div>
      </section>

      {/* Overview */}
      <section className="border-b border-slate-200 bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#E24C4A]">
                Overview
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-[#1A252C]">
                End-to-End Operations Without Hardware Ownership
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-slate-600">
                <p>
                  Unlock the full potential of drone technology without the burden of
                  ownership costs. Mavic Aviation&apos;s Drone as a Service (DaaS) model
                  empowers businesses to achieve maximum operational efficiency and manage
                  projects seamlessly—without the upfront investment in drone equipment.
                </p>
                <p>
                  We integrate advanced drone hardware, intelligent software, cutting-edge
                  analytics, and industry-leading operational practices to deliver
                  tailored DaaS solutions across diverse sectors. From surface to water and
                  air, our services are designed to meet the unique demands of each
                  project, ensuring precision, efficiency, and cost-effectiveness.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                <img
                  src="/images/expertise-mapping.jpg"
                  alt="Drone-as-a-Service aerial data workflow"
                  className="h-full w-full object-cover aspect-[16/10]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose DaaS */}
      <section className="border-b border-slate-200 bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-3">
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#199DC7]">
              Key Benefits
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-[#1A252C] sm:text-4xl">
              Why Choose DaaS with Mavic Aviation?
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              Maximize your return on investment (ROI), accelerate project timelines, and
              eliminate the complexities of drone management with our comprehensive DaaS
              offerings.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {DAAS_BENEFITS.map(({ num, title, desc }) => (
              <div
                key={num}
                className="rounded-xl border border-slate-200 bg-[#FFFFFF] p-7 space-y-4"
              >
                <span className="inline-block font-mono text-xs font-semibold text-[#E24C4A]">
                  {num}
                </span>
                <h3 className="text-xl font-bold text-[#1A252C]">{title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="border-b border-slate-200 bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#E24C4A]">
              Service Domains
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1A252C] sm:text-4xl">
              Industries &amp; Operational Domains
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {DAAS_INDUSTRIES.map(({ title, href, image, Icon }) => (
              <Link
                key={title}
                href={href}
                className="group overflow-hidden rounded-xl border border-slate-200 bg-[#FFFFFF] transition-shadow hover:shadow-md"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={image}
                    alt={title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#199DC7]/10 text-[#199DC7]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-base font-bold text-[#1A252C] group-hover:text-[#199DC7] transition-colors">
                      {title}
                    </h3>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#199DC7]" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#199DC7]/30 bg-[#FFFFFF] p-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-[#1A252C] sm:text-3xl">
                Ready to deploy Drone-as-a-Service?
              </h2>
              <p className="text-base text-slate-600">
                Tell us about your operational scope and timeline.
              </p>
            </div>
            <Link
              href="/contact?subject=Drone-as-a-Service%20(DaaS)"
              className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#199DC7] px-7 py-3.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#E24C4A]"
            >
              <span>Discuss Your Requirements</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
