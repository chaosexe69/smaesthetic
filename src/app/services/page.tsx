import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { SERVICES } from "@/data/services";
import ServicesGrid from "./ServicesGrid";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore our comprehensive range of aesthetic treatments at SM Aesthetic Clinic — from HydraFacial and chemical peels to laser hair removal and anti-aging therapies.",
  openGraph: {
    title: "Our Services | SM Aesthetic Clinic",
    description:
      "Explore our comprehensive range of aesthetic treatments in Srinagar.",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Our Services — SM Aesthetic Clinic",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Services | SM Aesthetic Clinic",
    description:
      "Explore HydraFacial, chemical peels, laser hair removal, and more at SM Aesthetic Clinic in Srinagar.",
    images: ["/og-image.svg"],
  },
};

export default function ServicesPage() {
  return (
    <main>
      {/* ════════════════════════════════════════════════
          Hero Banner
         ════════════════════════════════════════════════ */}
      <section className="relative flex items-center overflow-hidden pt-20">
        <div className="absolute inset-0 -z-10">
          <div
            className="h-full w-full bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070&auto=format&fit=crop')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/60" />
          <div className="absolute inset-0 bg-black/5" />
        </div>

        <Container className="w-full py-24 md:py-32">
          <div className="max-w-2xl">
            <span className="font-body text-xs font-medium uppercase tracking-[0.2em] text-accent">
              Our Treatments
            </span>
            <h1 className="mt-4 text-balance text-display-lg md:text-display-xl">
              Comprehensive Aesthetic Care
            </h1>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-foreground/70">
              Every treatment at SM Aesthetic Clinic is tailored to your
              unique needs — because your beauty deserves nothing less than
              a personalised approach.
            </p>
          </div>
        </Container>
      </section>

      {/* ════════════════════════════════════════════════
          All Services Grid
         ════════════════════════════════════════════════ */}
      <section className="py-section">
        <Container>
          <SectionHeading
            eyebrow="All Services"
            title="Explore Our Treatments"
            subtitle="Browse our full menu of aesthetic services, each designed to help you look and feel your best."
          />

          <div className="mt-16">
            <ServicesGrid services={SERVICES} />
          </div>
        </Container>
      </section>
    </main>
  );
}
