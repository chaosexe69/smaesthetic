"use client";

import Container from "@/components/ui/Container";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeInWhenVisible from "@/components/ui/FadeInWhenVisible";
import { type Service } from "@/data/services";

interface Props {
  service: Service;
}

/**
 * Renders the animated "Book This Treatment" CTA section at the bottom
 * of the service detail page.
 */
export default function ServiceDetailClient({ service }: Props) {
  return (
    <FadeInWhenVisible as="section" className="bg-muted/50 py-section">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <SectionHeading
            eyebrow="Ready to Begin?"
            title={`Start Your ${service.title} Journey`}
            subtitle="Book your consultation today and take the first step toward the results you deserve."
            align="center"
          />

          <div className="mt-10">
            <Link
              href="/book-appointment"
              className="inline-flex items-center rounded-full bg-accent px-10 py-4 font-body text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-accent-600 hover:shadow-soft-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Book a Consultation
            </Link>
          </div>
        </div>
      </Container>
    </FadeInWhenVisible>
  );
}
