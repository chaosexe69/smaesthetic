"use client";

import Link from "next/link";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import Container from "@/components/ui/Container";
import FadeInWhenVisible from "@/components/ui/FadeInWhenVisible";

/* ── Footer Data ── */

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Doctors", href: "/doctors" },
  { label: "Gallery", href: "/gallery" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
] as const;

const SERVICES_LINKS = [
  { label: "HydraFacial", href: "/services/hydrafacial" },
  { label: "Chemical Peels", href: "/services/chemical-peels" },
  { label: "Laser Hair Removal", href: "/services/laser-hair-removal" },
  { label: "PRP Therapy", href: "/services/prp-therapy" },
  {
    label: "Anti-Aging Treatments",
    href: "/services/anti-aging-treatments",
  },
];

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "https://instagram.com/smaestheticclinic",
    icon: FaInstagram,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/919419012345",
    icon: FaWhatsapp,
  },
];

/* ═══════════════════════════════════════════════════════════════
   Component
   ═══════════════════════════════════════════════════════════════ */

export default function Footer() {
  return (
    <FadeInWhenVisible as="footer" className="border-t border-white/5 bg-[#1C1C1C]">
      {/* ── Main columns ── */}
      <Container className="py-section lg:py-section-lg">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* ═══ Column 1 — Clinic Info ═══ */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="inline-block font-display text-xl font-semibold tracking-tight text-white"
            >
              SM <span className="text-accent">Aesthetic</span>{" "}
              <span className="hidden sm:inline">Clinic</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-white/55">
              Premium aesthetic medicine in Srinagar. Expert care, advanced
              treatments, and timeless results — because you deserve to feel
              confident in your own skin.
            </p>
            <p className="mt-4 text-sm text-white/45">
              Jahangir Chowk, Srinagar
              <br />
              Jammu &amp; Kashmir
            </p>
          </div>

          {/* ═══ Column 2 — Quick Links ═══ */}
          <div>
            <h4 className="mb-4 font-display text-sm font-semibold uppercase tracking-[0.12em] text-white">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/55 transition-colors duration-200 hover:text-accent focus-visible:outline-white/30"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ═══ Column 3 — Services ═══ */}
          <div>
            <h4 className="mb-4 font-display text-sm font-semibold uppercase tracking-[0.12em] text-white">
              Services
            </h4>
            <ul className="space-y-2.5">
              {SERVICES_LINKS.map((service) => (
                <li key={service.label}>
                  <Link
                    href={service.href}
                    className="text-sm text-white/55 transition-colors duration-200 hover:text-accent focus-visible:outline-white/30"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ═══ Column 4 — Contact ═══ */}
          <div>
            <h4 className="mb-4 font-display text-sm font-semibold uppercase tracking-[0.12em] text-white">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-white/55">
              <li>
                <a
                  href="tel:+919419012345"
                  className="transition-colors duration-200 hover:text-accent"
                >
                  +91 94190 12345
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@smaestheticclinic.com"
                  className="transition-colors duration-200 hover:text-accent"
                >
                  info@smaestheticclinic.com
                </a>
              </li>
              <li className="leading-relaxed text-white/45">
                Monday – Saturday
                <br />
                10:00 AM – 7:00 PM
              </li>
            </ul>
          </div>
        </div>

        {/* ── Social icons row ── */}
        <div className="mt-12 flex items-center justify-center gap-3 lg:mt-16">
          {SOCIAL_LINKS.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white/40 transition-all duration-200 hover:border-accent/60 hover:bg-accent/10 hover:text-accent focus-visible:outline-white/30"
              >
                <Icon size={18} />
              </a>
            );
          })}
        </div>
      </Container>

      {/* ── Bottom bar ── */}
      <div className="border-t border-white/5">
        <Container className="flex flex-col items-center gap-1 py-5 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-xs text-white/35">
            &copy; {new Date().getFullYear()} SM Aesthetic Clinic. All rights
            reserved.
          </p>
          <p className="text-xs text-white/25">
            Designed with <span className="text-accent/60">care</span>
          </p>
        </Container>
      </div>
    </FadeInWhenVisible>
  );
}
