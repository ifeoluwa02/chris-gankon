import type { Metadata } from "next";
import { notFound } from "next/navigation";
import IpdiNavbar from "@/components/IpdiNavbar";
import IpdiFooter from "@/components/IpdiFooter";
import IpdiLetterReaderClient from "@/components/IpdiLetterReaderClient";
import { openLetters } from "@/data/letters";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://intlpeace.org";

export function generateStaticParams() {
  return openLetters.map((letter) => ({
    slug: letter.slug,
  }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const letter = openLetters.find((l) => l.slug === params.slug);
  if (!letter) return { title: "Letter Not Found" };

  return {
    title: letter.title,
    description: letter.summary,
    alternates: {
      canonical: `/letters/${letter.slug}`,
    },
    openGraph: {
      title: letter.title,
      description: letter.summary,
      url: `${siteUrl}/letters/${letter.slug}`,
      type: "article",
      authors: [letter.signature.name],
      section: letter.category,
      images: [
        {
          url: "/assets/blog/nigeria-national-assembly.jpg",
          width: 1200,
          height: 630,
          alt: letter.title,
        },
      ],
    },
  };
}

export default function LetterDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const letter = openLetters.find((l) => l.slug === params.slug);
  if (!letter) notFound();

  const relatedLetters = openLetters
    .filter((l) => l.slug !== letter.slug)
    .slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: letter.officialHeading,
    name: letter.title,
    description: letter.summary,
    datePublished: letter.date,
    author: {
      "@type": "Person",
      name: "Chris Enoch Anthony Gankon",
      jobTitle: letter.signature.title,
    },
    publisher: {
      "@type": "Organization",
      name: "International Peace & Development Initiative",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/assets/ipdi-logo.svg`,
      },
    },
    associatedMedia: {
      "@type": "MediaObject",
      contentUrl: `${siteUrl}${letter.pdfUrl}`,
      encodingFormat: "application/pdf",
    },
  };

  return (
    <div className="min-h-screen bg-ivory-100 text-forest-900 flex flex-col print:bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <IpdiNavbar />
      <IpdiLetterReaderClient letter={letter} relatedLetters={relatedLetters} />
      <IpdiFooter />
    </div>
  );
}
