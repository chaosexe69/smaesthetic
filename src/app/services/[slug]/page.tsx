import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { SERVICES, getServiceBySlug } from "@/data/services";
import ServiceDetailClient from "./ServiceDetailClient";

/* ── Static paths for build ── */

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

/* ── Dynamic metadata ── */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) return { title: "Service Not Found" };

  const ogImages = [
    {
      url: "/og-image.svg",
      width: 1200,
      height: 630,
      alt: `${service.title} — SM Aesthetic Clinic`,
    },
  ];

  return {
    title: service.title,
    description: service.description,
    openGraph: {
      title: `${service.title} | SM Aesthetic Clinic`,
      description: service.description,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image" as const,
      title: `${service.title} | SM Aesthetic Clinic`,
      description:
        service.description.slice(0, 160),
      images: ["/og-image.svg"],
    },
  };
}

/* ── Page ── */

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) notFound();

  return (
    <main>
      {/* ════════════════════════════════════════════════
          Banner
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
            {/* Back link */}
            <Link
              href="/services"
              className="mb-6 inline-flex items-center gap-1.5 font-body text-sm font-medium text-primary transition-colors duration-200 hover:text-primary-600"
            >
              &larr; All Services
            </Link>

            <span
              className={
                "inline-block rounded-full px-3 py-0.5 font-body text-[11px] font-medium uppercase tracking-wider " +
                (service.category === "Skin"
                  ? "bg-primary/10 text-primary"
                  : service.category === "Hair"
                    ? "bg-accent/10 text-accent-600"
                    : "bg-muted-200/50 text-muted-600")
              }
            >
              {service.category}
            </span>

            <h1 className="mt-4 text-balance text-display-lg md:text-display-xl">
              {service.title}
            </h1>

            <p className="mt-4 max-w-lg text-lg leading-relaxed text-foreground/70">
              {service.description}
            </p>
          </div>
        </Container>
      </section>

      {/* ════════════════════════════════════════════════
          Content
         ════════════════════════════════════════════════ */}
      <section className="py-section">
        <Container>
          <div className="mx-auto grid max-w-5xl gap-16 lg:grid-cols-3">
            {/* ── Main content (left 2/3) ── */}
            <div className="lg:col-span-2">
              {/* Long description */}
              <div className="prose prose-base max-w-none text-foreground/70">
                <h2 className="mb-6 text-display-md text-foreground">
                  About This Treatment
                </h2>
                <p className="leading-relaxed">{service.longDescription}</p>
              </div>

              {/* What to Expect */}
              <div className="mt-16">
                <h2 className="mb-8 text-display-md text-foreground">
                  What to Expect
                </h2>
                <ol className="relative space-y-6 border-l-2 border-primary/20 pl-8">
                  {service.steps.map((step, i) => (
                    <li key={i} className="relative">
                      <span className="absolute -left-[2.35rem] flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                        {i + 1}
                      </span>
                      <p className="text-foreground/70">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* ── Sidebar (right 1/3) ── */}
            <aside className="lg:col-span-1">
              <div className="sticky top-28 rounded-2xl bg-white p-8 shadow-soft">
                {/* Pricing */}
                <div className="pb-6">
                  <span className="font-body text-xs font-medium uppercase tracking-wider text-foreground/40">
                    Price Range
                  </span>
                  <p className="mt-1.5 font-display text-xl font-semibold text-foreground">
                    {service.priceRange}
                  </p>
                </div>

                <div className="border-t border-muted py-6">
                  <span className="font-body text-xs font-medium uppercase tracking-wider text-foreground/40">
                    Duration
                  </span>
                  <p className="mt-1.5 font-display text-xl font-semibold text-foreground">
                    {service.duration}
                  </p>
                </div>

                <div className="border-t border-muted pb-6" />

                {/* CTA */}
                <Link
                  href="/book-appointment"
                  className="flex w-full items-center justify-center rounded-full bg-accent px-8 py-3.5 font-body text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-accent-600 hover:shadow-soft-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Book This Treatment
                </Link>

                <p className="mt-3 text-center font-body text-xs text-foreground/40">
                  Free consultation included with every booking
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* ════════════════════════════════════════════════
          Client-side interactions
         ════════════════════════════════════════════════ */}
      <ServiceDetailClient service={service} />
    </main>
  );
}
