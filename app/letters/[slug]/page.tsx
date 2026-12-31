import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LetterReaderClient from "@/components/LetterReaderClient";
import { openLetters } from "@/data/letters";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://chrisgankon.com";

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
          url: "/assets/about.png",
          width: 1200,
          height: 630,
          alt: letter.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: letter.title,
      description: letter.summary,
      images: ["/assets/about.png"],
    },
  };
}

export default function LetterDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const letter = openLetters.find((l) => l.slug === params.slug);

  if (!letter) {
    notFound();
  }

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
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "International Peace and Development Initiative",
      url: "https://intlpeace.org",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/assets/logo.svg`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteUrl}/letters/${letter.slug}`,
    },
    associatedMedia: {
      "@type": "MediaObject",
      contentUrl: `${siteUrl}${letter.pdfUrl}`,
      encodingFormat: "application/pdf",
    },
  };

  return (
    <div className="min-h-screen bg-[#F8F5EE] text-navy-950 flex flex-col selection:bg-gold-500 selection:text-white print:bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Navbar />
      <LetterReaderClient letter={letter} relatedLetters={relatedLetters} />
      <Footer />
    </div>
  );
}
