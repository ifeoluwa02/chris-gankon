import type { Metadata } from "next";
import LettersArchiveClient from "@/components/LettersArchiveClient";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://chrisgankon.com";

export const metadata: Metadata = {
  title: "Open Letters & Diplomatic Appeals | IPDI Signed Archive",
  description:
    "Read and download official signed open letters and international diplomatic appeals by Dr. Chris Gankon (IPDI) addressing insecurity, civilian protection, IEMAU-Nigeria, and the 2027 Nigerian general election.",
  alternates: {
    canonical: "/letters",
  },
  openGraph: {
    title: "Open Letters & Diplomatic Appeals | Chris Enoch Anthony Gankon",
    description:
      "Official signed correspondence from the International Peace & Development Initiative (IPDI) addressed to the global community, religious leaders, and Nigerian youths.",
    url: `${siteUrl}/letters`,
    images: [
      {
        url: "/assets/about.png",
        width: 1200,
        height: 630,
        alt: "Open Letters & Diplomatic Appeals by Dr. Chris Gankon",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Open Letters & Diplomatic Appeals | Chris Enoch Anthony Gankon",
    description:
      "Signed public appeals addressing insecurity, right to life, IEMAU-Nigeria, and Nigeria's 2027 general election.",
    images: ["/assets/about.png"],
  },
};

export default function LettersPage() {
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Open Letters & Diplomatic Appeals",
    description:
      "Official signed open letters and international diplomatic appeals by Dr. Chris Enoch Anthony Gankon, President/Founder of the International Peace & Development Initiative (IPDI).",
    url: `${siteUrl}/letters`,
    publisher: {
      "@type": "Organization",
      name: "International Peace and Development Initiative",
      url: "https://intlpeace.org",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <LettersArchiveClient />
    </>
  );
}
