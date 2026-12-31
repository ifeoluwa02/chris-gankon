"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Filter } from "lucide-react";
import { articles } from "@/data/articles";

const categories = [
  "All",
  "Governance & Public Life",
  "Peace & Development",
  "Intercultural Leadership",
  "African Christianity",
];

export default function InsightsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filtered =
    selectedCategory === "All"
      ? articles
      : articles.filter((a) => a.category === selectedCategory);

  const featured =
    selectedCategory === "All"
      ? filtered.find((a) => a.slug === "what-is-destroying-nigeria") ||
        filtered[0]
      : filtered[0];

  const rest = featured
    ? filtered.filter((a) => a.slug !== featured.slug)
    : [];
  const sideArticles = rest.slice(0, 3);
  const additionalArticles = rest.slice(3);

  return (
    <section
      id="insights"
      className="py-16 sm:py-24 lg:py-28 bg-ivory-100 border-b border-ivory-200"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-bold tracking-widest text-gold-600 uppercase block">
              01 / NEWS, BLOG &amp; COMMENTARIES
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-forest-900">
              Peace &amp; Policy Insights
            </h2>
            <p className="text-sm sm:text-base text-forest-900/75 font-light leading-relaxed">
              Articles, research notes, and public discussions on peaceful
              coexistence, governance, and development across Africa.
            </p>
          </div>

          <Link
            href="/insights"
            className="self-start sm:self-auto inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-forest-900 hover:text-gold-600 transition-colors group shrink-0"
          >
            <span>Browse Full Blog</span>
            <span className="w-8 h-8 rounded-full border border-forest-900/25 flex items-center justify-center transition-transform group-hover:translate-x-1">
              <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 sm:mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-forest-900/50 mr-1 flex items-center gap-1 shrink-0">
            <Filter className="w-3.5 h-3.5" />
            <span>Topic:</span>
          </span>
          {categories.map((cat) => {
            const count =
              cat === "All"
                ? articles.length
                : articles.filter((a) => a.category === cat).length;
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all touch-manipulation ${
                  isActive
                    ? "bg-forest-900 text-white shadow-md"
                    : "bg-white text-forest-900 border border-ivory-300 hover:border-gold-400"
                }`}
              >
                {cat === "All" ? `All (${count})` : `${cat} (${count})`}
              </button>
            );
          })}
        </div>

        {/* Lead Article + Side Stack */}
        {featured && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <Link
              href={`/insights/${featured.slug}`}
              className={`${
                sideArticles.length > 0 ? "lg:col-span-7" : "lg:col-span-12"
              } group block bg-white rounded-3xl p-5 sm:p-8 border border-ivory-200 shadow-sm hover:shadow-xl transition-all`}
            >
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-6 bg-forest-900">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex flex-wrap gap-2">
                  <span className="bg-forest-900/90 text-white text-[10px] font-semibold px-3 py-1 rounded-full backdrop-blur-sm">
                    {featured.date}
                  </span>
                  <span className="bg-gold-500 text-forest-950 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                    {featured.category}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-900 leading-snug group-hover:text-forest-600 transition-colors">
                  {featured.title}
                </h3>
                <p className="text-xs sm:text-sm text-forest-900/75 font-light leading-relaxed line-clamp-3">
                  {featured.excerpt}
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-forest-900/60">
                  <span className="font-semibold text-forest-900">
                    By {featured.author.name} · {featured.readTime}
                  </span>
                  <span className="inline-flex items-center gap-1 text-gold-600 font-bold group-hover:translate-x-0.5 transition-transform">
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>

            {sideArticles.length > 0 && (
              <div className="lg:col-span-5 space-y-4 sm:space-y-5">
                {sideArticles.map((article) => (
                  <Link
                    key={article.slug}
                    href={`/insights/${article.slug}`}
                    className="group flex items-center gap-4 p-4 rounded-2xl bg-white border border-ivory-200 shadow-sm hover:shadow-md hover:border-gold-400/60 transition-all touch-manipulation"
                  >
                    <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden shrink-0 bg-forest-900">
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="space-y-1.5 flex-1 min-w-0">
                      <div className="flex items-center gap-2 text-[10px] font-semibold text-forest-900/50">
                        <span className="text-gold-600 font-bold uppercase truncate">
                          {article.category}
                        </span>
                        <span>·</span>
                        <span className="shrink-0">{article.date}</span>
                      </div>
                      <h4 className="font-serif text-base sm:text-lg font-semibold text-forest-900 leading-snug line-clamp-2 group-hover:text-forest-600 transition-colors">
                        {article.title}
                      </h4>
                      <span className="text-[11px] text-forest-900/60 flex items-center gap-1">
                        <Clock className="w-3 h-3 text-gold-600" />
                        <span>{article.readTime}</span>
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Remaining Articles Row (so all 6 commentaries can be browsed on homepage) */}
        {additionalArticles.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {additionalArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/insights/${article.slug}`}
                className="group flex flex-col sm:flex-row items-stretch sm:items-center gap-4 p-4 sm:p-5 rounded-2xl bg-white border border-ivory-200 shadow-sm hover:shadow-md hover:border-gold-400/60 transition-all touch-manipulation"
              >
                <div className="relative w-full sm:w-36 aspect-[16/10] sm:aspect-[4/3] rounded-xl overflow-hidden shrink-0 bg-forest-900">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex items-center gap-2 text-[10px] font-semibold text-forest-900/50">
                    <span className="text-gold-600 font-bold uppercase truncate">
                      {article.category}
                    </span>
                    <span>·</span>
                    <span className="shrink-0">{article.date}</span>
                  </div>
                  <h4 className="font-serif text-lg sm:text-xl font-semibold text-forest-900 leading-snug line-clamp-2 group-hover:text-forest-600 transition-colors">
                    {article.title}
                  </h4>
                  <p className="text-xs text-forest-900/70 font-light line-clamp-2">
                    {article.excerpt}
                  </p>
                  <div className="pt-1 flex items-center justify-between text-[11px]">
                    <span className="text-forest-900/55 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-gold-600" />
                      <span>{article.readTime}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-gold-600 font-bold">
                      <span>Read</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
