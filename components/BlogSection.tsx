import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { articles } from "@/data/articles";

export default function BlogSection() {
  const featured = articles.find((a) => a.featured) || articles[0];
  const sideArticles = articles.filter((a) => a.slug !== featured.slug).slice(0, 3);

  return (
    <section id="blog" className="py-16 sm:py-24 lg:py-32 bg-[#F8F5EE] border-t border-cream-300">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex items-center justify-between mb-10 sm:mb-16">
          <div className="space-y-1">
            <span className="text-xs font-bold tracking-widest text-[#C2A25C] uppercase block">
              PUBLIC COMMENTARIES
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-navy-900">
              Blog &amp; Essays
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-navy-900 hover:text-gold-600 transition-colors group touch-manipulation"
          >
            <span>View All</span>
            <span className="w-7 h-7 rounded-full border border-navy-900/30 flex items-center justify-center transition-transform group-hover:translate-x-1">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Featured Post */}
          <Link
            href={`/blog/${featured.slug}`}
            className="lg:col-span-7 group block bg-white rounded-3xl p-5 sm:p-8 border border-cream-300 shadow-sm hover:shadow-xl transition-all"
          >
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-5 sm:mb-6">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                className="object-cover object-center group-hover:scale-102 transition-transform duration-700"
              />
              <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 flex gap-2">
                <span className="bg-navy-900/90 text-white text-[10px] sm:text-[11px] font-semibold px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-md backdrop-blur-sm">
                  {featured.date}
                </span>
                <span className="bg-[#C2A25C] text-navy-950 text-[10px] sm:text-[11px] font-bold px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-md">
                  {featured.category}
                </span>
              </div>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-navy-900 tracking-tight leading-snug group-hover:text-gold-600 transition-colors">
                {featured.title}
              </h3>
              <p className="text-xs sm:text-sm text-navy-900/70 font-light leading-relaxed line-clamp-2">
                {featured.excerpt}
              </p>
              <div className="flex items-center justify-between pt-2 text-xs text-slate-500">
                <span className="font-medium text-navy-900">
                  By {featured.author.name}
                </span>
                <span className="flex items-center gap-1 text-gold-600 font-semibold group-hover:translate-x-0.5 transition-transform">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </Link>

          {/* Right Column: 3 Side Articles */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-6">
            {sideArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                className="group block flex items-center gap-3.5 sm:gap-5 p-3.5 sm:p-4 rounded-2xl bg-white border border-cream-300 shadow-sm hover:shadow-md transition-all touch-manipulation"
              >
                <div className="relative w-20 h-20 sm:w-28 sm:h-28 rounded-xl overflow-hidden flex-shrink-0">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-1 sm:space-y-1.5 flex-1 min-w-0">
                  <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-semibold text-slate-400">
                    <span className="text-gold-600 font-bold uppercase">{article.category}</span>
                    <span>·</span>
                    <span>{article.date}</span>
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-navy-900 leading-snug tracking-tight line-clamp-2 group-hover:text-gold-600 transition-colors">
                    {article.title}
                  </h4>
                  <span className="text-[11px] text-slate-500 flex items-center gap-1 pt-0.5">
                    <Clock className="w-3 h-3" />
                    <span>{article.readTime}</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
