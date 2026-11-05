"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { articles, Article } from "@/data/articles";
import { ArrowLeft, ArrowRight, Clock, Calendar, Bookmark, Sparkles, Filter, CheckCircle2 } from "lucide-react";

export default function BlogListingPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [emailSubscribed, setEmailSubscribed] = useState<boolean>(false);
  const [subscriberEmail, setSubscriberEmail] = useState<string>("");

  const categories = [
    "All",
    "Governance & Public Life",
    "African Christianity",
    "Intercultural Leadership",
    "Peace & Development",
  ];

  const featuredArticle = articles.find((a) => a.featured) || articles[0];

  const filteredArticles = selectedCategory === "All"
    ? articles
    : articles.filter((a) => a.category === selectedCategory);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (subscriberEmail) {
      setEmailSubscribed(true);
      setSubscriberEmail("");
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F5EE] text-navy-950 flex flex-col selection:bg-gold-500 selection:text-white">
      <Navbar />

      <main className="flex-1 py-10 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          
          {/* Breadcrumb Navigation */}
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-navy-900/60 hover:text-navy-900 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Overview</span>
            </Link>
          </div>

          {/* Section Header */}
          <div className="max-w-3xl space-y-4 mb-14 sm:mb-20">
            <span className="text-xs font-bold tracking-widest text-gold-600 uppercase block">
              WRITINGS · COMMENTARIES · ESSAYS
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-navy-900 leading-tight">
              Thoughtful Analysis for a Complex World
            </h1>
            <p className="text-base sm:text-lg text-navy-900/80 font-light leading-relaxed">
              Public essays, theological reflections, and peacebuilding missiology by Chris Enoch Anthony Gankon, President/CEO of the International Peace &amp; Development Initiative.
            </p>
          </div>

          {/* ================= FEATURED ESSAY HIGHLIGHT ================= */}
          <div className="mb-20">
            <div className="relative bg-[#081726] text-white rounded-3xl overflow-hidden shadow-2xl border border-white/10 group">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10 lg:p-14">
                
                {/* Left/Top Content */}
                <div className="lg:col-span-7 space-y-5 order-2 lg:order-1">
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500 text-navy-950 font-bold uppercase tracking-wider text-[10px]">
                      <Sparkles className="w-3 h-3" />
                      <span>Featured Highlight</span>
                    </span>
                    <span className="text-gold-300 font-semibold">
                      {featuredArticle.category}
                    </span>
                    <span className="text-slate-400">·</span>
                    <span className="text-slate-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {featuredArticle.readTime}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white leading-snug group-hover:text-gold-400 transition-colors">
                    <Link href={`/blog/${featuredArticle.slug}`}>
                      {featuredArticle.title}
                    </Link>
                  </h2>

                  <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed line-clamp-3">
                    {featuredArticle.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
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
                        <span className="text-[10px] text-slate-400">
                          {featuredArticle.date}
                        </span>
                      </div>
                    </div>

                    <Link
                      href={`/blog/${featuredArticle.slug}`}
                      className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-950 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Right/Bottom Image */}
                <div className="lg:col-span-5 relative aspect-[16/11] rounded-2xl overflow-hidden order-1 lg:order-2 shadow-lg">
                  <Image
                    src={featuredArticle.image}
                    alt={featuredArticle.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#081726]/60 via-transparent to-transparent" />
                </div>

              </div>
            </div>
          </div>

          {/* ================= CATEGORY FILTER TABS ================= */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mr-2 flex items-center gap-1 shrink-0">
              <Filter className="w-3.5 h-3.5" />
              <span>Filter:</span>
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all touch-manipulation ${
                  selectedCategory === cat
                    ? "bg-navy-900 text-white shadow-md"
                    : "bg-white text-navy-900 border border-cream-300 hover:border-gold-400"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* ================= ARTICLE GRID ================= */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
            {filteredArticles.map((article) => (
              <article
                key={article.slug}
                className="group bg-white rounded-3xl overflow-hidden border border-cream-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Article Thumbnail */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="bg-navy-900/90 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded backdrop-blur-sm">
                        {article.category}
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-7 space-y-3">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span>{article.date}</span>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {article.readTime}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-navy-900 leading-snug tracking-tight group-hover:text-gold-600 transition-colors">
                      <Link href={`/blog/${article.slug}`}>
                        {article.title}
                      </Link>
                    </h3>

                    <p className="text-xs sm:text-sm text-navy-900/70 font-light leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                {/* Footer / Read Link */}
                <div className="px-6 pb-6 sm:px-7 sm:pb-7 pt-4 border-t border-cream-100 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-slate-500">
                    By {article.author.name.split(" ")[0]} {article.author.name.split(" ").slice(-1)[0]}
                  </span>

                  <Link
                    href={`/blog/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-900 group-hover:text-gold-600 transition-colors"
                  >
                    <span>Read</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* ================= NEWSLETTER / ARTICLE SUBSCRIPTION ================= */}
          <div className="bg-[#081726] text-white rounded-3xl p-8 sm:p-12 lg:p-16 border border-white/10 text-center relative overflow-hidden">
            <div className="max-w-2xl mx-auto space-y-4 relative z-10">
              <span className="text-xs font-bold tracking-widest text-gold-400 uppercase block">
                NEWSLETTER &amp; RESEARCH DISPATCHES
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Stay In Conversation
              </h2>
              <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                Receive new commentaries on African Christianity, public policy, and intercultural peacebuilding directly in your inbox.
              </p>

              {emailSubscribed ? (
                <div className="pt-4 inline-flex items-center gap-2 text-gold-400 text-sm font-semibold">
                  <CheckCircle2 className="w-5 h-5 text-gold-400" />
                  <span>Thank you for subscribing to Chris Gankon&apos;s dispatches.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="pt-4 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                  <input
                    type="email"
                    required
                    value={subscriberEmail}
                    onChange={(e) => setSubscriberEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 bg-white/10 border border-white/20 rounded-full px-5 py-3.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-gold-400"
                  />
                  <button
                    type="submit"
                    className="bg-gold-500 hover:bg-gold-400 active:bg-gold-600 text-navy-950 px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all shadow-md shrink-0"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

