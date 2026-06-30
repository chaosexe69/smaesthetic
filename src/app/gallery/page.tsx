import type { Metadata } from "next";
import GalleryContent from "./GalleryContent";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Take a visual tour of SM Aesthetic Clinic — browse our facility, advanced equipment, and real patient before & after results.",
  openGraph: {
    title: "Gallery | SM Aesthetic Clinic",
    description:
      "Take a visual tour of our facility, advanced equipment, and real patient before & after results.",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Gallery — SM Aesthetic Clinic",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gallery | SM Aesthetic Clinic",
    description:
      "Browse our clinic environment, treatments, and patient transformations.",
    images: ["/og-image.svg"],
  },
};

export default function GalleryPage() {
  return (
    <main>
      <GalleryContent />
    </main>
  );
}
