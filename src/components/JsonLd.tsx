/**
 * JsonLd – renders JSON-LD structured data for LocalBusiness / MedicalClinic
 * schema inline so crawlers can index the clinic's name, address, contact
 * info, hours, and geo location.
 *
 * Usage: place <JsonLd /> inside the root <body> (e.g. in layout.tsx).
 */
export default function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": "https://smaestheticclinic.com",
    name: "SM Aesthetic Clinic",
    description:
      "Premium aesthetic medicine in Srinagar. Expert care, advanced treatments, and timeless results.",
    url: "https://smaestheticclinic.com",
    telephone: "+91 94190 12345",
    email: "info@smaestheticclinic.com",
    image: "https://smaestheticclinic.com/og-image.svg",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jahangir Chowk",
      addressLocality: "Srinagar",
      addressRegion: "Jammu & Kashmir",
      postalCode: "190001",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 34.0826, // placeholder – verify & update
      longitude: 74.7907, // placeholder – verify & update
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "10:00",
        closes: "19:00",
      },
    ],
    sameAs: [
      "https://instagram.com/smaestheticclinic",
      "https://wa.me/919419012345",
    ],
    priceRange: "₹₹",
    medicalSpecialty: ["Dermatology", "CosmeticSurgery", "PlasticSurgery"],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema, null, 2) }}
    />
  );
}
