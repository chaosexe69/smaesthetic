import type { Metadata } from "next";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with SM Aesthetic Clinic in Srinagar. Book a consultation, find our address, or reach us by phone or email.",
  openGraph: {
    title: "Contact Us | SM Aesthetic Clinic",
    description:
      "Visit SM Aesthetic Clinic in Jahangir Chowk, Srinagar. Call, email, or book online.",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Contact SM Aesthetic Clinic — Srinagar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | SM Aesthetic Clinic",
    description:
      "Visit us in Jahangir Chowk, Srinagar, or call +91 94190 12345 to book a consultation.",
    images: ["/og-image.svg"],
  },
};

export default function ContactPage() {
  return <ContactContent />;
}
