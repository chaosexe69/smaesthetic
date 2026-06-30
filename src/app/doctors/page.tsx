import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { DOCTORS } from "@/data/doctors";
import DoctorsGrid from "./DoctorsGrid";

export const metadata: Metadata = {
  title: "Our Doctors",
  description:
    "Meet the expert team of practitioners at SM Aesthetic Clinic — experienced professionals dedicated to your aesthetic journey.",
  openGraph: {
    title: "Our Doctors | SM Aesthetic Clinic",
    description:
      "Meet the expert team of practitioners at SM Aesthetic Clinic.",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Our Doctors — SM Aesthetic Clinic",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Doctors | SM Aesthetic Clinic",
    description:
      "Meet our expert team of aesthetic practitioners in Srinagar.",
    images: ["/og-image.svg"],
  },
};

export default function DoctorsPage() {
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
              Our Team
            </span>
            <h1 className="mt-4 text-balance text-display-lg md:text-display-xl">
              Meet Our Doctors
            </h1>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-foreground/70">
              Behind every treatment plan is a practitioner who cares. Get to
              know the experts who will guide you on your aesthetic journey.
            </p>
          </div>
        </Container>
      </section>

      {/* ════════════════════════════════════════════════
          Doctors Grid
         ════════════════════════════════════════════════ */}
      <section className="py-section">
        <Container>
          <DoctorsGrid doctors={DOCTORS} />
        </Container>
      </section>
    </main>
  );
}
