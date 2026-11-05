import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { articles, Article } from "@/data/articles";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Calendar,
  Share2,
  Bookmark,
  CheckCircle2,
  ExternalLink,
  BookOpen,
} from "lucide-react";

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const article = articles.find((a) => a.slug === params.slug);
  if (!article) return { title: "Article Not Found" };

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://chrisgankon.com";

  return {
    title: article.title,
    description: article.excerpt,
    alternates: {
      canonical: `/blog/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url: `${siteUrl}/blog/${article.slug}`,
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
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [article.image],
      creator: "@chrisgankon",
    },
  };
}

export default function ArticleReadingPage({
  params,
}: {
  params: { slug: string };
}) {
  const article = articles.find((a) => a.slug === params.slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = articles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://chrisgankon.com";

  const articleJsonLd = {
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
      name: "International Peace and Development Initiative",
      url: "https://intlpeace.org",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/assets/logo.svg`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteUrl}/blog/${article.slug}`,
    },
  };

  return (
    <div className="min-h-screen bg-[#F8F5EE] text-navy-950 flex flex-col selection:bg-gold-500 selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Navbar />

      <main className="flex-1 py-10 sm:py-16">
        <article className="max-w-4xl mx-auto px-5 sm:px-8">
          
          {/* Breadcrumb Navigation */}
          <div className="mb-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-navy-900/60 hover:text-navy-900 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to All Articles</span>
            </Link>
          </div>

          {/* Article Header */}
          <header className="space-y-6 mb-12">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="bg-navy-900 text-white px-3 py-1 rounded-full font-bold uppercase tracking-wider text-[10px]">
                {article.category}
              </span>
              <span className="text-slate-500 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {article.date}
              </span>
              <span className="text-slate-400">·</span>
              <span className="text-slate-500 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {article.readTime}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-5xl font-bold tracking-tight text-navy-900 leading-tight">
              {article.title}
            </h1>

            <p className="text-lg sm:text-xl text-navy-900/80 font-normal leading-relaxed">
              {article.subtitle}
            </p>

            {/* Author Byline */}
            <div className="pt-6 border-t border-cream-300 flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#C2A25C] shadow-sm">
                  <Image
                    src={article.author.avatar}
                    alt={article.author.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-navy-900">
                    {article.author.name}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {article.author.role}
                  </p>
                </div>
              </div>

              {/* Source attribution link */}
              <a
                href="https://intlpeace.org"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-gold-600 hover:text-gold-700 bg-white px-3.5 py-1.5 rounded-full border border-cream-300 shadow-sm"
              >
                <span>intlpeace.org</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </header>

          {/* Hero Image */}
          <div className="relative aspect-[16/9] rounded-3xl overflow-hidden shadow-xl mb-12 border border-cream-300">
            <Image
              src={article.image}
              alt={article.title}
              fill
              priority
              className="object-cover"
            />
          </div>

          {/* Essay Body Paragraphs */}
          <div className="space-y-6 text-base sm:text-lg text-navy-900/85 leading-relaxed font-serif">
            {article.content.map((paragraph, index) => {
              if (index === 0) {
                return (
                  <p
                    key={index}
                    className="first-letter:text-6xl first-letter:font-bold first-letter:text-navy-900 first-letter:float-left first-letter:mr-3 first-letter:leading-none text-lg sm:text-xl font-normal"
                  >
                    {paragraph}
                  </p>
                );
              }
              if (index === 2) {
                return (
                  <div key={index} className="space-y-6">
                    <div className="my-8 p-6 sm:p-8 rounded-2xl bg-white border-l-4 border-l-[#C2A25C] border border-cream-300 shadow-sm font-sans">
                      <p className="text-base sm:text-lg font-serif italic text-navy-900 leading-relaxed">
                        &ldquo;True transformation requires moving from spontaneous public anger to durable institutional strategy. Marches can topple corrupt officials, but only sustained civic education and principled leadership can build roads, reform healthcare, and safeguard the peace.&rdquo;
                      </p>
                      <span className="block text-xs font-bold uppercase tracking-wider text-gold-600 mt-3">
                        — Chris Enoch Anthony Gankon
                      </span>
                    </div>
                    <p>{paragraph}</p>
                  </div>
                );
              }
              return <p key={index}>{paragraph}</p>;
            })}
          </div>

          {/* Source Attribution Box */}
          <div className="mt-12 p-6 rounded-2xl bg-[#EFE9DC]/70 border border-[#DDD5C5] text-xs text-navy-900/80 space-y-1 font-sans">
            <span className="font-bold uppercase tracking-wider text-navy-900 block">
              Editorial Note &amp; Attribution
            </span>
            <p>
              This essay draws upon Chris Enoch Anthony Gankon&apos;s published analyses and public missiology at the International Peace and Development Initiative (
              <a
                href="https://intlpeace.org"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold hover:text-gold-600"
              >
                intlpeace.org
              </a>
              ). Used with permission.
            </p>
          </div>

          {/* Author Bio Box */}
          <div className="mt-12 p-8 sm:p-10 rounded-3xl bg-white border border-cream-300 shadow-md space-y-6 font-sans">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-[#C2A25C] flex-shrink-0">
                <Image
                  src={article.author.avatar}
                  alt={article.author.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="space-y-3 text-center sm:text-left flex-1">
                <span className="text-[10px] font-bold tracking-widest uppercase text-gold-600 block">
                  ABOUT THE AUTHOR
                </span>
                <h4 className="text-xl font-bold text-navy-900">
                  {article.author.name}
                </h4>
                <p className="text-sm text-navy-900/80 leading-relaxed font-light">
                  Chris is an intercultural scholar, educator, and the President/CEO of the International Peace and Development Initiative (intlpeace.org). He is pursuing doctoral work at Biola University&apos;s Cook School of Intercultural Studies, examining the intersection of African Christianity, political discipleship, and civic transformation.
                </p>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-2">
                  <Link
                    href="/consultation"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-navy-900 text-white text-xs font-semibold hover:bg-navy-800 transition-colors"
                  >
                    <span>Book a Consultation</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/book"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-cream-300 hover:border-gold-500 text-navy-900 text-xs font-semibold transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-gold-600" />
                    <span>View New Book</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Related Articles Section */}
          <div className="mt-20 pt-12 border-t border-cream-300 font-sans">
            <h3 className="text-2xl font-bold text-navy-900 mb-8">
              More Essays by Chris Gankon
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden border border-cream-300 p-4 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="relative aspect-[16/10] rounded-xl overflow-hidden">
                      <Image
                        src={rel.image}
                        alt={rel.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gold-600 block">
                      {rel.category}
                    </span>
                    <h4 className="text-sm font-bold text-navy-900 line-clamp-2 group-hover:text-gold-600 transition-colors">
                      {rel.title}
                    </h4>
                  </div>
                  <div className="pt-3 text-[11px] text-slate-400">
                    {rel.readTime}
                  </div>
                </Link>
              ))}
            </div>
          </div>

        </article>
      </main>

      <Footer />
    </div>
  );
}

