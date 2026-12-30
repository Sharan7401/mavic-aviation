import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Crosshair,
  ShieldCheck,
  SunMedium,
  Map as MapIcon,
  MessageSquareQuote,
  Compass,
  Waves,
  Radar,
} from "lucide-react";
import { HeroSlider } from "@/components/HeroSlider";

const CORE_SERVICES = [
  {
    title: "Aerial Mapping & Inspections",
    desc: "Aerial mapping and inspections combine cutting-edge technology with advanced data analysis to provide accurate and efficient solutions for various industries.",
    href: "/services#aerial-mapping",
    image: "/images/hero-aerial.jpg",
    Icon: Compass,
  },
  {
    title: "High-Resolution Hydrographic Surveys",
    desc: "Our high-resolution hydrographic surveys deliver precise and comprehensive insights into underwater and coastal environments.",
    href: "/services#hydrographic-surveys",
    image: "/images/hero-surface.jpg",
    Icon: Waves,
  },
  {
    title: "Underwater Visual Inspection Services",
    desc: "Our underwater visual inspection services offer unparalleled expertise and precision for assessing submerged structures and environments.",
    href: "/services#underwater-inspection",
    image: "/images/hero-underwater.jpg",
    Icon: Radar,
  },
];

const KEY_ADVANTAGES = [
  {
    title: "Millimeter-level accuracy for reliable data.",
    Icon: Crosshair,
    accent: "blue",
  },
  {
    title: "Aerial Inspections: Smarter, Safer, Faster.",
    Icon: ShieldCheck,
    accent: "red",
  },
  {
    title: "Wind turbines and solar panel inspections.",
    Icon: SunMedium,
    accent: "blue",
  },
  {
    title: "Aerial Mapping: Maps That Speak Volumes.",
    Icon: MapIcon,
    accent: "red",
  },
];

export default function HomePage() {
  return (
    <div className="bg-[#FFFFFF]">
      {/* 1. Hero Section (3 Slides) */}
      <HeroSlider />

      {/* 2. Brand Statement */}
      <section className="border-b border-slate-200 bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-slate-400 mb-4">
            Mavic Aviation
          </p>
          <h2 className="text-4xl font-extrabold tracking-tight text-[#1A252C] sm:text-5xl lg:text-7xl lg:leading-[1.08]">
            <span className="text-[#199DC7]">Mapping</span> the{" "}
            <span className="text-[#E24C4A]">Future</span>, One{" "}
            <span className="text-[#199DC7]">Flight</span> at a Time.
          </h2>
        </div>
      </section>

      {/* 3. Drone Services We Offer */}
      <section className="border-b border-slate-200 bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-12">
            <div>
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#199DC7]">
                Capabilities
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1A252C] sm:text-4xl">
                Drone Services We Offer
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#199DC7] hover:text-[#E24C4A] transition-colors"
            >
              <span>View All Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {CORE_SERVICES.map(({ title, desc, href, image, Icon }) => (
              <article
                key={title}
                className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-[#FFFFFF] transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={image}
                    alt={title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6 space-y-6">
                  <div className="space-y-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#199DC7]/10 text-[#199DC7]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl font-bold text-[#1A252C]">{title}</h3>
                    <p className="text-sm leading-relaxed text-slate-600">{desc}</p>
                  </div>
                  <div>
                    <Link
                      href={href}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#199DC7] hover:text-[#E24C4A] transition-colors"
                    >
                      <span>Know More</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. About Mavic Aviation */}
      <section className="border-b border-slate-200 bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#E24C4A]">
                About Mavic Aviation
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-[#1A252C] sm:text-4xl">
                Mavic Aviation: Leading the Drone Revolution
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                Mavic Aviation is a trusted partner for commercial drone services,
                delivering innovative solutions with cutting-edge technology. As an
                emerging industry player, we specialize in aerial surveying, mapping,
                inspections, and visual data processing to provide end-to-end solutions
                for various industries.
              </p>
              <div>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-md bg-[#E24C4A] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#199DC7]"
                >
                  <span>Fly with Us Today</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                <img
                  src="/images/expertise-mapping.jpg"
                  alt="Aerial mapping and surveying data"
                  className="h-full w-full object-cover aspect-[16/10]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Drone-as-a-Service (DaaS) */}
      <section className="border-b border-slate-200 bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#199DC7]/30 bg-[#FFFFFF] p-8 sm:p-12 lg:p-16">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8 space-y-4">
                <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#199DC7]">
                  Operational Model
                </span>
                <h2 className="text-3xl font-bold tracking-tight text-[#1A252C] sm:text-4xl">
                  Drone-as-a-Service (DaaS)
                </h2>
                <p className="text-base leading-relaxed text-slate-600 max-w-2xl">
                  Enhance operational efficiency without investing in hardware, software,
                  and analytics using Drone-as-a-Service solution.
                </p>
              </div>
              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <Link
                  href="/daas"
                  className="inline-flex items-center gap-2 rounded-md bg-[#199DC7] px-6 py-3.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#E24C4A]"
                >
                  <span>Know More</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Key Advantages */}
      <section className="border-b border-slate-200 bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#199DC7]">
              Key Advantages
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1A252C] sm:text-4xl">
              Precision Across Air, Surface &amp; Subsea
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {KEY_ADVANTAGES.map(({ title, Icon, accent }, idx) => (
              <div
                key={title}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#FFFFFF] p-6 space-y-6"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-lg ${
                      accent === "blue"
                        ? "bg-[#199DC7]/10 text-[#199DC7]"
                        : "bg-[#E24C4A]/10 text-[#E24C4A]"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs text-slate-400">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="text-lg font-bold leading-snug text-[#1A252C]">
                  {title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Testimonials */}
      <section className="border-b border-slate-200 bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-10">
            <div>
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#E24C4A]">
                Client Feedback
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1A252C] sm:text-4xl">
                Testimonials
              </h2>
            </div>
          </div>

          <div className="rounded-xl border border-dashed border-slate-300 bg-[#FFFFFF] p-8 sm:p-12 text-center">
            <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#199DC7]/10 text-[#199DC7] mb-4">
              <MessageSquareQuote className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-[#1A252C]">
              Client Testimonials &amp; Project Highlights
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
              Verified client testimonials and project figures will be published here
              following formal management approval.
            </p>
          </div>
        </div>
      </section>

      {/* 8. Contact CTA */}
      <section className="bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-slate-200 bg-[#FFFFFF] p-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="space-y-3 max-w-2xl">
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#199DC7]">
                Contact Mavic Aviation
              </span>
              <h2 className="text-2xl font-bold tracking-tight text-[#1A252C] sm:text-3xl">
                We are always ready to help you and answer your questions.
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#E24C4A] px-7 py-3.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#199DC7]"
            >
              <span>Get in Touch</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
