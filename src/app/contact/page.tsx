import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Phone, Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Mavic Aviation in Pondicherry for aerial mapping, hydrographic surveying, underwater inspection, and DaaS enquiries.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#FFFFFF]">
      {/* Hero Heading */}
      <section className="border-b border-slate-200 bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#E24C4A]">
            Contact Us
          </span>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-[#1A252C] sm:text-5xl lg:text-6xl">
            Get in Touch
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            We are always ready to help you and answer your questions.
          </p>
        </div>
      </section>

      {/* Contact Details + Form */}
      <section className="border-b border-slate-200 bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-xl border border-slate-200 bg-[#FFFFFF] p-6 space-y-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#199DC7]/10 text-[#199DC7]">
                  <Phone className="h-5 w-5" />
                </div>
                <h2 className="text-sm font-mono uppercase tracking-wider text-slate-400">
                  Call Center
                </h2>
                <p className="text-lg font-bold text-[#1A252C]">
                  <a
                    href="tel:+919092232225"
                    className="hover:text-[#199DC7] transition-colors"
                  >
                    +91 90922 32225
                  </a>
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-[#FFFFFF] p-6 space-y-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#199DC7]/10 text-[#199DC7]">
                  <Mail className="h-5 w-5" />
                </div>
                <h2 className="text-sm font-mono uppercase tracking-wider text-slate-400">
                  Email
                </h2>
                <div className="flex flex-col gap-1.5 text-base font-semibold text-[#1A252C]">
                  <a
                    href="mailto:admin@mavicaviation.com"
                    className="hover:text-[#199DC7] transition-colors"
                  >
                    admin@mavicaviation.com
                  </a>
                  <a
                    href="mailto:director@mavicaviation.com"
                    className="hover:text-[#199DC7] transition-colors"
                  >
                    director@mavicaviation.com
                  </a>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-[#FFFFFF] p-6 space-y-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#E24C4A]/10 text-[#E24C4A]">
                  <MapPin className="h-5 w-5" />
                </div>
                <h2 className="text-sm font-mono uppercase tracking-wider text-slate-400">
                  Our Location
                </h2>
                <p className="text-base font-medium leading-relaxed text-[#1A252C]">
                  21A, Lawspet Main Road, Pudupet, Puducherry – 605 008
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="rounded-xl border border-slate-200 p-8 text-sm text-slate-500">
                    Loading contact form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Location */}
      <section className="bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#199DC7]">
              Headquarters
            </span>
            <h2 className="mt-2 text-2xl font-bold text-[#1A252C] sm:text-3xl">
              Mavic Aviation — Puducherry
            </h2>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
            <iframe
              title="Mavic Aviation Location — 21A, Lawspet Main Road, Pudupet, Puducherry – 605 008"
              src="https://www.google.com/maps?q=21A,+Lawspet+Main+Road,+Pudupet,+Puducherry+605008&output=embed"
              className="h-[420px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
