import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Target, Eye, Compass, Waves, Radar } from "lucide-react";

export const metadata: Metadata = {
  title: "About Mavic Aviation",
  description:
    "Founded in 2020 in Pondicherry, Tamil Nadu, Mavic Aviation delivers aerial surveying, mapping, hydrographic surveys, and underwater inspection solutions.",
};

const CAPABILITY_PILLARS = [
  {
    title: "Aerial Surveying & Mapping",
    detail: "High-precision photogrammetry, topographic mapping, and asset inspections.",
    image: "/images/hero-aerial.jpg",
    Icon: Compass,
  },
  {
    title: "Hydrographic Surveying",
    detail: "Surface-based bathymetric and coastal environment surveying.",
    image: "/images/hero-surface.jpg",
    Icon: Waves,
  },
  {
    title: "Underwater Visual Inspection",
    detail: "Submerged infrastructure assessment via commercial ROV systems.",
    image: "/images/hero-underwater.jpg",
    Icon: Radar,
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#FFFFFF]">
      {/* Hero */}
      <section className="border-b border-slate-200 bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#199DC7]">
            About Mavic Aviation
          </span>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold tracking-tight text-[#1A252C] sm:text-5xl lg:text-6xl lg:leading-[1.1]">
            Revolutionizing Industries with Cutting Edge Drone Technology
          </h1>
        </div>
      </section>

      {/* About the Company */}
      <section className="border-b border-slate-200 bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#E24C4A]">
                Our Story
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1A252C] sm:text-4xl">
                With diverse talents and a shared passion for excellence
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-6 text-base leading-relaxed text-slate-600">
              <p>
                At Mavic Aviation, we believe the sky is not the limit—it&apos;s the
                launchpad for innovation, pushing the boundaries of what&apos;s possible.
                Since our founding in 2020, and with our headquarters based in the dynamic
                city of Pondicherry, Tamil Nadu, we have been at the forefront of
                revolutionizing industries through advanced drone technology.
              </p>
              <p>
                Our journey began with a single mission: to redefine how industries gather
                data, monitor assets, and carry out complex operations in a faster, safer,
                and more efficient manner. Today, we specialize in delivering highly
                precise, data-driven solutions that enable businesses to scale new
                heights. Whether it&apos;s aerial surveying, mapping, asset monitoring, or
                inspections, we provide a broad range of services that leverage
                cutting-edge drone platforms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-b border-slate-200 bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-[#FFFFFF] p-8 sm:p-10 space-y-4">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#199DC7]/10 text-[#199DC7]">
                <Target className="h-5 w-5" />
              </div>
              <h2 className="text-2xl font-bold text-[#1A252C]">Our Mission</h2>
              <p className="text-base leading-relaxed text-slate-600">
                To lead the future of commercial drone services through innovation,
                precision, and a commitment to excellence, ensuring every client
                experience is seamless, safe, and value-driven.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-[#FFFFFF] p-8 sm:p-10 space-y-4">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#E24C4A]/10 text-[#E24C4A]">
                <Eye className="h-5 w-5" />
              </div>
              <h2 className="text-2xl font-bold text-[#1A252C]">Our Vision</h2>
              <p className="text-base leading-relaxed text-slate-600">
                To redefine industry standards by offering intelligent, drone-based
                solutions that make the skies a tool for success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise & Experience */}
      <section className="border-b border-slate-200 bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#199DC7]">
              Technical Capabilities
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1A252C] sm:text-4xl">
              Expertise &amp; Experience
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Integrated surveying and inspection operations spanning aerial platforms,
              surface hydrography, and underwater visual systems.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {CAPABILITY_PILLARS.map(({ title, detail, image, Icon }) => (
              <div
                key={title}
                className="overflow-hidden rounded-xl border border-slate-200 bg-[#FFFFFF]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={image}
                    alt={title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#199DC7]/10 text-[#199DC7]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#1A252C]">{title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-[#FFFFFF] p-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-[#1A252C] sm:text-3xl">
                Ready to discuss your next project?
              </h2>
              <p className="text-base text-slate-600">
                We are always ready to help you and answer your questions.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#199DC7] px-7 py-3.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#E24C4A]"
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
