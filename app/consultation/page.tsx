import type { Metadata } from "next";
import ConsultationPageClient from "@/components/ConsultationPageClient";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://chrisgankon.com";

export const metadata: Metadata = {
  title: "Book a Consultation | Political, Public & Academic Advisory",
  description:
    "Schedule an advisory session with Chris Enoch Anthony Gankon. Providing high-level political consultation, public ethics mentoring, and academic program development across Africa and the Global South.",
  alternates: {
    canonical: "/consultation",
  },
  openGraph: {
    title: "Book a Consultation | Chris Enoch Anthony Gankon",
    description:
      "Political mentoring, public consultancy, and higher education advisory with intercultural scholar Chris Enoch Anthony Gankon.",
    url: `${siteUrl}/consultation`,
    images: [
      {
        url: "/assets/about.png",
        width: 1200,
        height: 630,
        alt: "Consultation with Chris Enoch Anthony Gankon",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Book a Consultation | Chris Enoch Anthony Gankon",
    description:
      "Political mentoring, public consultancy, and higher education advisory with intercultural scholar Chris Enoch Anthony Gankon.",
    images: ["/assets/about.png"],
  },
};

export default function ConsultationPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Leadership, Political & Academic Advisory Consultation",
    provider: {
      "@type": "Person",
      name: "Chris Enoch Anthony Gankon",
      url: siteUrl,
    },
    areaServed: ["Nigeria", "Kenya", "Sub-Saharan Africa", "Global"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Consultation Offerings",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Political Consultation & Public Leadership Mentoring",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Public Consultancy & Civil Society Advisory",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Academic Advisory & Higher Education Curriculum Formation",
          },
        },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <ConsultationPageClient />
    </>
  );
}
