import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import FeatureCard from "@/components/ui/FeatureCard";
import AboutStory from "@/components/sections/AboutStory";
import {
  Award,
  Microscope,
  Heart,
  ShieldCheck,
  Star,
  Users,
  Syringe,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about SM Aesthetic Clinic — our mission, philosophy, and commitment to premium aesthetic medicine in Srinagar.",
  openGraph: {
    title: "About SM Aesthetic Clinic",
    description:
      "Learn about SM Aesthetic Clinic — our mission, philosophy, and commitment to premium aesthetic medicine in Srinagar.",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "About SM Aesthetic Clinic — Premium Aesthetic Medicine in Srinagar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About SM Aesthetic Clinic",
    description:
      "Learn about our mission, philosophy, and commitment to premium aesthetic medicine in Srinagar.",
    images: ["/og-image.svg"],
  },
};

/* ── Feature Card Data ── */

const FEATURES = [
  {
    icon: <Award size={28} strokeWidth={1.5} />,
    title: "Experienced Doctors",
    description:
      "Our team brings years of specialized training and clinical experience, ensuring every treatment is performed with precision and care.",
  },
  {
    icon: <Microscope size={28} strokeWidth={1.5} />,
    title: "Advanced Technology",
    description:
      "We invest in the latest aesthetic technology and evidence-based techniques to deliver safe, effective, and predictable results.",
  },
  {
    icon: <Heart size={28} strokeWidth={1.5} />,
    title: "Personalized Care",
    description:
      "Every treatment plan is tailored to your unique anatomy, goals, and lifestyle — because one size never fits all.",
  },
  {
    icon: <ShieldCheck size={28} strokeWidth={1.5} />,
    title: "Hygienic Environment",
    description:
      "We maintain the highest standards of sterilization and hygiene, exceeding clinical safety protocols for your peace of mind.",
  },
];

/* ── Stats Data ── */

const STATS = [
  { end: 10, suffix: "+", label: "Years Experience", icon: <Star size={20} strokeWidth={1.5} /> },
  { end: 5000, suffix: "+", label: "Happy Patients", icon: <Users size={20} strokeWidth={1.5} /> },
  { end: 20, suffix: "+", label: "Treatments Offered", icon: <Syringe size={20} strokeWidth={1.5} /> },
];

/* ── Page ── */

export default function AboutPage() {
  return (
    <main>
      {/* ════════════════════════════════════════════════
          Hero Banner
         ════════════════════════════════════════════════ */}
      <section className="relative flex items-center overflow-hidden pt-20">
        {/* Background */}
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
              About
            </span>
            <h1 className="mt-4 text-balance text-display-lg md:text-display-xl">
              About SM Aesthetic Clinic
            </h1>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-foreground/70">
              Discover the story behind Srinagar&apos;s premier aesthetic
              medicine destination — where expertise, artistry, and compassion
              converge.
            </p>
          </div>
        </Container>
      </section>

      <AboutStory />

      {/* ════════════════════════════════════════════════
          Why Choose Us
         ════════════════════════════════════════════════ */}
      <section className="bg-muted/50 py-section">
        <Container>
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Excellence in Every Detail"
            subtitle="We set the standard for aesthetic care in Srinagar — here is what sets us apart."
          />

          <div className="mt-16 grid gap-8 sm:grid-cols-2">
            {FEATURES.map((feature, index) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                index={index}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* ════════════════════════════════════════════════
          Stats Row
         ════════════════════════════════════════════════ */}
      <section className="bg-primary py-section">
        <Container>
          <div className="mx-auto max-w-4xl">
            {/* Inline heading with light colours for dark background */}
            <div className="mx-auto max-w-3xl text-center">
              <span className="mb-4 block font-body text-xs font-medium uppercase tracking-[0.2em] text-primary-100">
                Our Impact
              </span>
              <h2 className="text-balance text-display-md text-white md:text-display-lg">
                Trusted by Thousands
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-lg text-primary-100/80">
                Numbers that reflect our commitment to excellence and the trust
                our patients place in us.
              </p>
            </div>

            <div className="mt-16 grid gap-10 sm:grid-cols-3">
              {STATS.map((stat) => (
                <AnimatedCounter
                  key={stat.label}
                  end={stat.end}
                  suffix={stat.suffix}
                  label={stat.label}
                  icon={stat.icon}
                  duration={stat.end > 1000 ? 2500 : 1800}
                  valueClassName="text-white"
                  labelClassName="text-primary-100/80"
                />
              ))}
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
