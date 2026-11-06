import type { Metadata } from "next";
import BookPageClient from "@/components/BookPageClient";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://chrisgankon.com";

export const metadata: Metadata = {
  title: "Prophets with the Spirit of Balaam | Book by Chris E. Anthony Gankon",
  description:
    "Prophets with the Spirit of Balaam exposes a sobering truth: not every prophetic voice speaks of God. Tracing how genuine spiritual gifting can be twisted by greed, ambition, and compromise, Chris E. Anthony Gankon delivers an urgent wake-up call for purity in the prophetic.",
  alternates: {
    canonical: "/book",
  },
  openGraph: {
    title: "Prophets with the Spirit of Balaam | Chris E. Anthony Gankon",
    description:
      "Exposing seductive spirituality, manipulation, deceptive revelation, and the commercialization of the prophetic in modern church culture. Pre-order with guest checkout powered by Shopify.",
    url: `${siteUrl}/book`,
    images: [
      {
        url: "/assets/book-cover.png",
        width: 1076,
        height: 1602,
        alt: "Prophets with the Spirit of Balaam by Chris E. Anthony Gankon",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prophets with the Spirit of Balaam | Chris E. Anthony Gankon",
    description:
      "Exposing seductive spirituality, manipulation, and the commercialization of the prophetic. Discover the new book.",
    images: ["/assets/book-cover.png"],
  },
};

export default function BookPage() {
  const bookJsonLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: "Prophets with the Spirit of Balaam",
    alternateName: "Prophet with the Spirit of Balaam",
    author: {
      "@type": "Person",
      name: "Chris E. Anthony Gankon",
      url: siteUrl,
    },
    url: `${siteUrl}/book`,
    image: `${siteUrl}/assets/book-cover.png`,
    description:
      "Prophets with the Spirit of Balaam exposes a sobering truth: not every prophetic voice speaks of God — some are driven by the same ancient spirit that corrupted Balaam. Tracing how genuine spiritual gifting can be twisted by greed, ambition, and compromise into a tool for personal gain.",
    genre: ["Christian Theology", "Prophetic Ministry", "African Christianity", "Spiritual Discernment"],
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
        name: "Digital Suite (ePub + PDF)",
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
