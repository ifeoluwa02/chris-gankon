import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import IpdiNavbar from "@/components/IpdiNavbar";
import IpdiFooter from "@/components/IpdiFooter";
import { articles } from "@/data/articles";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://intlpeace.org";

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const article = articles.find((a) => a.slug === params.slug);
  if (!article) return { title: "Commentary Not Found" };

  return {
    title: article.title,
    description: article.excerpt,
    alternates: {
      canonical: `/insights/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url: `${siteUrl}/insights/${article.slug}`,
      type: "article",
      publishedTime: article.date,
      authors: [article.author.name],
      section: article.category,
      images: [
        {
          url: article.image,
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },
  };
}

export default function InsightDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const article = articles.find((a) => a.slug === params.slug);
  if (!article) notFound();

  const relatedArticles = articles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);

  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    image: `${siteUrl}${article.image}`,
    datePublished: article.date,
    author: {
      "@type": "Person",
      name: article.author.name,
      jobTitle: article.author.role,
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
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteUrl}/insights/${article.slug}`,
    },
  };

  return (
    <div className="min-h-screen bg-ivory-100 text-forest-900 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }}
      />
      <IpdiNavbar />

      <main className="flex-1 py-10 sm:py-16">
        <article className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="mb-8">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest-900/60 hover:text-forest-900 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to All Insights</span>
            </Link>
          </div>

          <header className="space-y-5 mb-10">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="bg-forest-900 text-gold-300 px-3 py-1 rounded-full font-bold uppercase tracking-wider text-[10px]">
                {article.category}
              </span>
              <span className="text-forest-900/60 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-gold-600" />
                {article.date}
              </span>
              <span className="text-ivory-300">·</span>
              <span className="text-forest-900/60 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-gold-600" />
                {article.readTime}
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-forest-900 leading-tight">
              {article.title}
            </h1>

            <p className="text-base sm:text-xl text-forest-900/75 font-light leading-relaxed">
              {article.subtitle}
            </p>

            <div className="pt-5 border-t border-ivory-200 flex items-center gap-3.5">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-gold-500 shadow-sm">
                <Image
                  src={article.author.avatar}
                  alt={article.author.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="text-sm font-bold text-forest-900">
                  {article.author.name}
                </h2>
                <p className="text-xs text-forest-900/60">
                  {article.author.role}
                </p>
              </div>
            </div>
          </header>

          <div className="relative aspect-[16/9] rounded-3xl overflow-hidden shadow-xl mb-12 border border-ivory-200 bg-forest-900">
            <Image
              src={article.image}
              alt={article.title}
              fill
              priority
              className="object-cover"
            />
          </div>

          {/* Body Content */}
          <div className="bg-white rounded-3xl border border-ivory-200 p-6 sm:p-10 lg:p-12 shadow-sm space-y-6 font-serif">
            {article.content.map((paragraph, idx) => (
              <p
                key={idx}
                className={`text-[17px] sm:text-lg text-forest-950/90 leading-[1.85] ${
                  idx === 0
                    ? "first-letter:text-5xl first-letter:font-bold first-letter:text-forest-900 first-letter:float-left first-letter:mr-3 first-letter:leading-none"
                    : ""
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Author Bio Card */}
          <div className="mt-12 bg-forest-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6 shadow-xl">
            <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-gold-400 shrink-0">
              <Image
                src="/assets/about.png"
                alt="Dr. Chris Enoch Anthony Gankon"
                fill
                className="object-cover object-top"
              />
            </div>
            <div className="space-y-2 text-center sm:text-left">
              <span className="text-[10px] font-bold uppercase tracking-widest text-gold-400">
                About the Author
              </span>
              <h3 className="font-serif text-2xl font-semibold text-white">
                Dr. Chris Enoch Anthony Gankon, Ph.D.
              </h3>
              <p className="text-xs sm:text-sm text-ivory-200/80 font-light leading-relaxed">
                Co-Founder and President/CEO of the International Peace &amp;
                Development Initiative (IPDI), advocating for peacebuilding,
                human rights, civilian protection, and accountable governance
                across Nigeria and the Global South.
              </p>
              <Link
                href="/letters"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-gold-300 hover:text-gold-200 pt-1"
              >
                <span>Read Official Signed Appeals</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Related Commentaries */}
          <section className="mt-16 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-900">
                More Insights from IPDI
              </h2>
              <Link
                href="/insights"
                className="text-xs font-bold text-gold-600 hover:text-forest-900 inline-flex items-center gap-1"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/insights/${rel.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden border border-ivory-200 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] bg-forest-900">
                      <Image
                        src={rel.image}
                        alt={rel.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-gold-600">
                        {rel.category}
                      </span>
                      <h3 className="font-serif text-lg font-semibold text-forest-900 leading-snug line-clamp-2 group-hover:text-forest-600 transition-colors">
                        {rel.title}
                      </h3>
                    </div>
                  </div>
                  <div className="px-5 pb-4 text-xs font-semibold text-forest-900/60">
                    {rel.readTime}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </main>

      <IpdiFooter />
    </div>
  );
}
