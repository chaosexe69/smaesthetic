"use client";

import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeInWhenVisible from "@/components/ui/FadeInWhenVisible";
import { type Doctor } from "@/data/doctors";

interface Props {
  doctor: Doctor;
}

export default function DoctorProfileClient({ doctor }: Props) {
  const firstName = doctor.name.split(" ")[1];

  return (
    <FadeInWhenVisible as="section" className="bg-muted/50 py-section">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <SectionHeading
            eyebrow="Book an Appointment"
            title={`Consult with ${firstName}`}
            subtitle="Take the first step toward achieving your aesthetic goals with a personalised consultation."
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
