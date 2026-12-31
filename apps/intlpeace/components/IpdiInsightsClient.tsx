"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import IpdiNavbar from "@/components/IpdiNavbar";
import IpdiFooter from "@/components/IpdiFooter";
import { articles } from "@/data/articles";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Filter,
  Sparkles,
} from "lucide-react";

export default function IpdiInsightsClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = [
    "All",
    "Governance & Public Life",
    "Peace & Development",
    "Intercultural Leadership",
    "African Christianity",
  ];

  const featuredArticle =
    articles.find((a) => a.slug === "what-is-destroying-nigeria") || articles[0];

  const filteredArticles =
    selectedCategory === "All"
      ? articles
      : articles.filter((a) => a.category === selectedCategory);

  return (
    <div className="min-h-screen bg-ivory-100 text-forest-900 flex flex-col">
      <IpdiNavbar />

      <main className="flex-1 py-10 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest-900/60 hover:text-forest-900 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to IPDI Home</span>
            </Link>
          </div>

          <div className="max-w-3xl space-y-4 mb-12 sm:mb-16">
            <span className="text-xs font-bold tracking-widest text-gold-600 uppercase block">
              RECOVERED INSIGHTS · POLICY · COMMENTARY
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-forest-900 leading-tight">
              Peace &amp; Policy Insights
            </h1>
            <p className="text-base sm:text-lg text-forest-900/80 font-light leading-relaxed">
              Recovered essays, conflict analyses, and public commentaries from
              the International Peace &amp; Development Initiative archive.
            </p>
          </div>

          {/* Featured Commentary */}
          <div className="mb-14 sm:mb-16 bg-forest-900 text-white rounded-3xl overflow-hidden shadow-2xl border border-forest-700 group">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10 lg:p-12">
              <div className="lg:col-span-7 space-y-5 order-2 lg:order-1">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500 text-forest-950 font-bold uppercase tracking-wider text-[10px]">
                    <Sparkles className="w-3 h-3" />
                    <span>Featured Commentary</span>
                  </span>
                  <span className="text-gold-300 font-semibold">
                    {featuredArticle.category}
                  </span>
                  <span className="text-ivory-200/40">·</span>
                  <span className="text-ivory-200/75 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {featuredArticle.readTime}
                  </span>
                </div>

                <h2 className="font-serif text-2xl sm:text-4xl font-semibold tracking-tight text-white leading-snug group-hover:text-gold-300 transition-colors">
                  <Link href={`/insights/${featuredArticle.slug}`}>
                    {featuredArticle.title}
                  </Link>
                </h2>

                <p className="text-sm sm:text-base text-ivory-200/80 font-light leading-relaxed line-clamp-3">
                  {featuredArticle.excerpt}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="relative w-10 h-10 rounded-full overflow-hidden border border-gold-400/40">
                      <Image
                        src={featuredArticle.author.avatar}
                        alt={featuredArticle.author.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-white block">
                        {featuredArticle.author.name}
                      </span>
                      <span className="text-[10px] text-ivory-200/65">
                        {featuredArticle.date}
                      </span>
                    </div>
                  </div>

                  <Link
                    href={`/insights/${featuredArticle.slug}`}
                    className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-forest-950 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all"
                  >
                    <span>Read Commentary</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 relative aspect-[16/11] rounded-2xl overflow-hidden order-1 lg:order-2 shadow-lg">
                <Image
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-forest-900/50 mr-2 flex items-center gap-1 shrink-0">
              <Filter className="w-3.5 h-3.5" />
              <span>Topic:</span>
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all touch-manipulation ${
                  selectedCategory === cat
                    ? "bg-forest-900 text-white shadow-md"
                    : "bg-white text-forest-900 border border-ivory-300 hover:border-gold-400"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article) => (
              <article
                key={article.slug}
                className="group bg-white rounded-3xl overflow-hidden border border-ivory-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-forest-900">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-forest-900/90 text-gold-300 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full backdrop-blur-sm">
                      {article.category}
                    </span>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 text-xs text-forest-900/50">
                      <span>{article.date}</span>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-gold-600" />
                        {article.readTime}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-forest-900 leading-snug group-hover:text-forest-600 transition-colors">
                      <Link href={`/insights/${article.slug}`}>
                        {article.title}
                      </Link>
                    </h3>
                    <p className="text-xs sm:text-sm text-forest-900/75 font-light leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-ivory-100 flex items-center justify-between text-xs">
                  <span className="font-semibold text-forest-900/80">
                    {article.author.name}
                  </span>
                  <Link
                    href={`/insights/${article.slug}`}
                    className="inline-flex items-center gap-1 text-gold-600 hover:text-forest-900 font-bold"
                  >
                    <span>Read</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      <IpdiFooter />
    </div>
  );
}
