import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

/* ── Display Font (Serif) ── */
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

/* ── Body Font (Sans-Serif) ── */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

/* ── Metadata ── */
export const metadata: Metadata = {
  metadataBase: new URL("https://smaestheticclinic.com"),
  title: {
    default: "SM Aesthetic Clinic | Premium Aesthetic Medicine in Srinagar",
    template: "%s | SM Aesthetic Clinic",
  },
  description:
    "Experience premium aesthetic medicine at SM Aesthetic Clinic in Srinagar. Expert care, advanced treatments, and timeless results.",
  keywords: [
    "aesthetic clinic Srinagar",
    "skin care Kashmir",
    "hair treatment Srinagar",
    "HydraFacial Srinagar",
    "laser hair removal Kashmir",
    "anti-aging treatments Srinagar",
    "SM Aesthetic Clinic",
    "aesthetic medicine Jammu & Kashmir",
  ],
  authors: [{ name: "SM Aesthetic Clinic" }],
  creator: "SM Aesthetic Clinic",
  publisher: "SM Aesthetic Clinic",
  openGraph: {
    title: "SM Aesthetic Clinic",
    description:
      "Premium aesthetic medicine in Srinagar. Expert care, advanced treatments.",
    url: "https://smaestheticclinic.com",
    siteName: "SM Aesthetic Clinic",
    type: "website",
    locale: "en_IN",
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
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://smaestheticclinic.com",
  },
};

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import ScrollProgressBar from "@/components/ui/ScrollProgressBar";
import PageTransitionWrapper from "@/components/layout/PageTransitionWrapper";
import JsonLd from "@/components/JsonLd";
import { MobileMenuProvider } from "@/contexts/MobileMenuContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-background font-body text-foreground antialiased">
        <JsonLd />
        <MobileMenuProvider>
          <ScrollProgressBar />
          <Navbar />
          <PageTransitionWrapper>{children}</PageTransitionWrapper>
          <Footer />
          <WhatsAppButton />
        </MobileMenuProvider>
      </body>
    </html>
  );
}
