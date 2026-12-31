import type { Metadata } from "next";
import IpdiLettersArchiveClient from "@/components/IpdiLettersArchiveClient";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://intlpeace.org";

export const metadata: Metadata = {
  title: "Open Letters & Diplomatic Appeals",
  description:
    "Official signed open letters and diplomatic appeals from the International Peace & Development Initiative (IPDI) addressing insecurity, civilian protection, IEMAU-Nigeria, and Nigeria's 2027 general election.",
  alternates: {
    canonical: "/letters",
  },
  openGraph: {
    title: "Open Letters & Diplomatic Appeals | IPDI",
    description:
      "Read or download all 5 official signed IPDI appeals addressed to the global community, religious leaders, and Nigerian youths.",
    url: `${siteUrl}/letters`,
    images: [
      {
        url: "/assets/blog/nigeria-national-assembly.jpg",
        width: 1200,
        height: 630,
        alt: "IPDI Open Letters & Diplomatic Appeals",
      },
    ],
  },
};

export default function LettersPage() {
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Open Letters & Diplomatic Appeals",
    description:
      "Official signed correspondence from the International Peace & Development Initiative (IPDI, EIN: 87-1690609).",
    url: `${siteUrl}/letters`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <IpdiLettersArchiveClient />
    </>
  );
}
