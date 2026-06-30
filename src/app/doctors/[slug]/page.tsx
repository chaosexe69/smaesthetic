import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { DOCTORS, getDoctorBySlug } from "@/data/doctors";
import DoctorProfileClient from "./DoctorProfileClient";

/* ── Static paths ── */

export function generateStaticParams() {
  return DOCTORS.map((doc) => ({ slug: doc.slug }));
}

/* ── Dynamic metadata ── */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doctor = getDoctorBySlug(slug);

  if (!doctor) return { title: "Doctor Not Found" };

  const ogImages = [
    {
      url: "/og-image.svg",
      width: 1200,
      height: 630,
      alt: `${doctor.name} — SM Aesthetic Clinic`,
    },
  ];

  return {
    title: doctor.name,
    description: `${doctor.name} – ${doctor.title}. ${doctor.bio.slice(0, 160)}`,
    openGraph: {
      title: `${doctor.name} | SM Aesthetic Clinic`,
      description: `Meet ${doctor.name}, ${doctor.title} specialising in ${doctor.specialty}.`,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image" as const,
      title: `${doctor.name} | SM Aesthetic Clinic`,
      description: `Meet ${doctor.name}, ${doctor.title} — ${doctor.specialty} specialist in Srinagar.`,
      images: ["/og-image.svg"],
    },
  };
}

/* ── Page ── */

export default async function DoctorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doctor = getDoctorBySlug(slug);

  if (!doctor) notFound();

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
          <Link
            href="/doctors"
            className="mb-6 inline-flex items-center gap-1.5 font-body text-sm font-medium text-primary transition-colors duration-200 hover:text-primary-600"
          >
            &larr; All Doctors
          </Link>

          <div className="flex flex-col items-start gap-8 md:flex-row md:items-center">
            {/* Photo */}
            <div
              className="h-36 w-36 shrink-0 rounded-2xl bg-cover bg-center shadow-soft md:h-44 md:w-44"
              style={{ backgroundImage: `url('${doctor.photo}')` }}
            />

            <div>
              <span className="font-body text-xs font-medium uppercase tracking-[0.2em] text-accent">
                {doctor.specialty}
              </span>
              <h1 className="mt-2 text-balance text-display-lg md:text-display-xl">
                {doctor.name}
              </h1>
              <p className="mt-1 font-body text-base text-foreground/50">
                {doctor.title}
              </p>
              <p className="mt-1 font-body text-sm text-foreground/40">
                {doctor.experience} of experience
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* ════════════════════════════════════════════════
          Content
         ════════════════════════════════════════════════ */}
      <section className="py-section">
        <Container>
          <div className="mx-auto grid max-w-5xl gap-16 lg:grid-cols-3">
            {/* ── Main (left 2/3) ── */}
            <div className="lg:col-span-2">
              {/* Bio */}
              <div>
                <h2 className="mb-6 text-display-md text-foreground">About</h2>
                <p className="leading-relaxed text-foreground/70">
                  {doctor.bio}
                </p>
              </div>

              {/* Qualifications */}
              <div className="mt-16">
                <h2 className="mb-6 text-display-md text-foreground">
                  Qualifications
                </h2>
                <ul className="space-y-3">
                  {doctor.qualifications.map((q, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-1.5 flex h-2 w-2 shrink-0 rounded-full bg-accent" />
                      <span className="text-foreground/70">{q}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Specialties */}
              <div className="mt-16">
                <h2 className="mb-6 text-display-md text-foreground">
                  Specialties
                </h2>
                <div className="flex flex-wrap gap-2">
                  {doctor.specialties.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-primary/10 px-4 py-1.5 font-body text-sm text-primary"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Sidebar (right 1/3) ── */}
            <aside className="lg:col-span-1">
              <div className="sticky top-28 rounded-2xl bg-white p-8 shadow-soft">
                <div
                  className="mx-auto mb-6 h-48 w-48 rounded-2xl bg-cover bg-center shadow-soft"
                  style={{ backgroundImage: `url('${doctor.photo}')` }}
                />

                <h3 className="text-center font-display text-xl font-semibold text-foreground">
                  {doctor.name}
                </h3>
                <p className="mt-1 text-center font-body text-sm text-foreground/50">
                  {doctor.title}
                </p>

                <div className="mt-2 text-center">
                  <span className="inline-block rounded-full bg-primary/10 px-3 py-0.5 font-body text-[11px] font-medium uppercase tracking-wider text-primary">
                    {doctor.specialty}
                  </span>
                </div>

                <div className="mt-6 border-t border-muted pt-6">
                  <Link
                    href="/book-appointment"
                    className="flex w-full items-center justify-center rounded-full bg-accent px-8 py-3.5 font-body text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-accent-600 hover:shadow-soft-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    Book with {doctor.name.split(" ")[1]}
                  </Link>
                  <p className="mt-3 text-center font-body text-xs text-foreground/40">
                    Free consultation included
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* ── Animated bottom CTA ── */}
      <DoctorProfileClient doctor={doctor} />
    </main>
  );
}
