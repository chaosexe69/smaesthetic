import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import ServicesSection from "@/components/sections/ServicesSection";
import DoctorsSection from "@/components/sections/DoctorsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import GallerySection from "@/components/sections/GallerySection";
import BeforeAfterSection from "@/components/sections/BeforeAfterSection";
import AboutPreview from "@/components/sections/AboutPreview";

export const metadata: Metadata = {
  title: {
    absolute:
      "SM Aesthetic Clinic | Premium Aesthetic Medicine in Srinagar",
  },
  description:
    "Experience premium aesthetic medicine at SM Aesthetic Clinic in Srinagar. Expert care, advanced treatments, and timeless results.",
  openGraph: {
    title: "SM Aesthetic Clinic — Premium Aesthetic Medicine in Srinagar",
    description:
      "Expert care, advanced treatments, and timeless results at Srinagar's premier aesthetic medicine destination.",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "SM Aesthetic Clinic — Premium Aesthetic Medicine in Srinagar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SM Aesthetic Clinic",
    description:
      "Premium aesthetic medicine in Srinagar. Expert care, advanced treatments.",
    images: ["/og-image.svg"],
  },
};

export default function Home() {
  return (
    <main>
      <Hero />
      <ServicesSection />
      <DoctorsSection />
      <TestimonialsSection />
      <GallerySection />
      <BeforeAfterSection />
      <AboutPreview />
    </main>
  );
}
