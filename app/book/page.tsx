import type { Metadata } from "next";
import BookPageClient from "@/components/BookPageClient";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://chrisgankon.com";

export const metadata: Metadata = {
  title: "The Forthcoming Book | Christian Higher Education & Public Life",
  description:
    "Explore and pre-order the forthcoming book by Chris Enoch Anthony Gankon. Examining Christian higher education, public discipleship, and intercultural leadership across the African continent.",
  alternates: {
    canonical: "/book",
  },
  openGraph: {
    title: "The Book | Chris Enoch Anthony Gankon",
    description:
      "A rigorous exploration of Christian Higher Education, Faith, and the Public Square in Africa. Pre-order with guest checkout powered by Shopify.",
    url: `${siteUrl}/book`,
    images: [
      {
        url: "/assets/about.png",
        width: 1200,
        height: 630,
        alt: "The Forthcoming Book by Chris Enoch Anthony Gankon",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Book | Chris Enoch Anthony Gankon",
    description:
      "Christian Higher Education, Faith & the Public Square in Africa. Pre-order now.",
    images: ["/assets/about.png"],
  },
};

export default function BookPage() {
  const bookJsonLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: "Christian Higher Education and the African Public Square",
    author: {
      "@type": "Person",
      name: "Chris Enoch Anthony Gankon",
      url: siteUrl,
    },
    url: `${siteUrl}/book`,
    workExample: [
      {
        "@type": "Book",
        bookFormat: "https://schema.org/Hardcover",
        name: "Collector's Hardcover Edition",
        offers: {
          "@type": "Offer",
          price: "34.99",
          priceCurrency: "USD",
          availability: "https://schema.org/PreOrder",
        },
      },
      {
        "@type": "Book",
        bookFormat: "https://schema.org/Paperback",
        name: "Standard Paperback Edition",
        offers: {
          "@type": "Offer",
          price: "24.99",
          priceCurrency: "USD",
          availability: "https://schema.org/PreOrder",
        },
      },
      {
        "@type": "Book",
        bookFormat: "https://schema.org/EBook",
        name: "Digital Edition (ePub & PDF)",
        offers: {
          "@type": "Offer",
          price: "14.99",
          priceCurrency: "USD",
          availability: "https://schema.org/PreOrder",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bookJsonLd) }}
      />
      <BookPageClient />
    </>
  );
}
