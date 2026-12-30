import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Linkedin, Instagram, Youtube, Globe } from "lucide-react";

const COMPANY_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Drone-as-a-Service", href: "/daas" },
  { label: "Contact Us", href: "/contact" },
];

const SERVICE_LINKS = [
  { label: "Aerial Mapping & Inspections", href: "/services#aerial-mapping" },
  { label: "High-Resolution Hydrographic Surveys", href: "/services#hydrographic-surveys" },
  { label: "Underwater Visual Inspection Services", href: "/services#underwater-inspection" },
  { label: "Data Processing & Analytics", href: "/services#data-processing" },
  { label: "Law Enforcement Support", href: "/services#law-enforcement" },
  { label: "Asset Surveillance & Monitoring", href: "/services#asset-surveillance" },
];

const SOCIAL_PLACEHOLDERS = [
  { name: "LinkedIn", Icon: Linkedin },
  { name: "Instagram", Icon: Instagram },
  { name: "YouTube", Icon: Youtube },
  { name: "Website", Icon: Globe },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#FFFFFF] text-[#1A252C]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-block" aria-label="Mavic Aviation Home">
              <img
                src="/images/mavic-logo.png"
                alt="Mavic Aviation"
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-600">
              Precision aerial mapping, high-resolution hydrographic surveying, and
              underwater visual inspection solutions headquartered in Pondicherry, India.
            </p>

            {/* Social Media Icons — Inactive until official profile URLs are supplied */}
            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Connect
              </p>
              <div className="flex items-center gap-3">
                {SOCIAL_PLACEHOLDERS.map(({ name, Icon }) => (
                  <span
                    key={name}
                    role="img"
                    aria-label={`${name} (official profile URL pending)`}
                    title={`${name} — official profile link pending`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-slate-400 cursor-default"
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-[#199DC7]">
              Company
            </h3>
            <ul className="space-y-3 text-sm">
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-600 transition-colors hover:text-[#199DC7]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-[#199DC7]">
              Services
            </h3>
            <ul className="space-y-3 text-sm">
              {SERVICE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-600 transition-colors hover:text-[#199DC7]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-[#E24C4A]">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#199DC7] mt-0.5" />
                <a href="tel:+919092232225" className="hover:text-[#199DC7] transition-colors">
                  +91 90922 32225
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#199DC7] mt-0.5" />
                <div className="flex flex-col gap-1">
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
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#E24C4A] mt-0.5" />
                <span>21A, Lawspet Main Road, Pudupet, Puducherry – 605 008</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal & Copyright Bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-slate-200 pt-8 text-xs text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Mavic Aviation. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <span title="Policy document pending publication">
              Terms of Use <span className="text-slate-400">(Pending)</span>
            </span>
            <span title="Policy document pending publication">
              Privacy Policy <span className="text-slate-400">(Pending)</span>
            </span>
            <span title="Policy document pending publication">
              Environmental Policy <span className="text-slate-400">(Pending)</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
