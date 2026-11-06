"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ShieldCheck,
  Truck,
  CheckCircle2,
  ChevronDown,
  ShoppingBag,
  ExternalLink,
  Sparkles,
  Award,
  Globe2,
  FileText,
  X,
  Flame,
  Eye,
  AlertTriangle,
} from "lucide-react";

interface BookFormat {
  id: string;
  name: string;
  price: number;
  badge?: string;
  weight: string;
  description: string;
  variantId: string;
}

export default function BookPageClient() {
  const [selectedFormat, setSelectedFormat] = useState<string>("hardcover");
  const [quantity, setQuantity] = useState<number>(1);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState<boolean>(false);
  const [excerptModalOpen, setExcerptModalOpen] = useState<boolean>(false);
  const [expandedChapter, setExpandedChapter] = useState<number | null>(0);

  // Shopify Store configuration
  const shopifyStore = process.env.NEXT_PUBLIC_SHOPIFY_STORE || "chris-gankon.myshopify.com";

  const formats: BookFormat[] = [
    {
      id: "hardcover",
      name: "Collector's Hardcover",
      price: 34.99,
      badge: "Most Popular",
      weight: "Gold Foil Dust Jacket · Heavyweight Clothbound",
      description: "Custom gold foil stamping on midnight navy cloth, premium archival paper, and gold satin ribbon marker.",
      variantId: "472910381001",
    },
    {
      id: "paperback",
      name: "Standard Paperback",
      price: 24.99,
      weight: "Velvet Soft-Touch Matte Cover",
      description: "Designed for intensive study, congregational reading groups, and personal notes with lay-flat binding.",
      variantId: "472910381002",
    },
    {
      id: "digital",
      name: "Digital Suite (ePub + PDF)",
      price: 14.99,
      badge: "Instant Delivery",
      weight: "Immediate Digital Download · DRM-Free",
      description: "Optimized for Kindle, Apple Books, Kobo, iPad, and desktop annotation apps with interactive links.",
      variantId: "472910381003",
    },
  ];

  const chapters = [
    {
      num: "Chapter 01",
      title: "The Sobering Reality: Not Every Voice Speaks of God",
      summary:
        "The contemporary church is inundated with self-proclaimed prophetic declarations. This chapter establishes the theological urgency of spiritual discernment in an age that confuses charismatic showmanship with holy commission.",
      pages: "pp. 1–28",
    },
    {
      num: "Chapter 02",
      title: "The Ancient Archetype of Balaam: Gifting Twisted by Ambition",
      summary:
        "A rigorous exegetical dive into Numbers 22–24. Balaam possessed authentic prophetic sensitivity, yet his inner compass was compromised by the royal prestige, wealth, and honors of King Balak.",
      pages: "pp. 29–64",
    },
    {
      num: "Chapter 03",
      title: "Seductive Spirituality & The Tactics of Manipulation",
      summary:
        "Examining how modern prophetic figures exploit psychological vulnerability, spiritual anxiety, and cultural superstition to establish personal control and financial leverage over congregants.",
      pages: "pp. 65–102",
    },
    {
      num: "Chapter 04",
      title: "Moral Flexibility and Deceptive Revelation",
      summary:
        "When prophets adjust divine truth to suit political patrons or wealthy donors. Tracing the devastating erosion of prophetic integrity when truth is modified for private convenience.",
      pages: "pp. 103–140",
    },
    {
      num: "Chapter 05",
      title: "The Commercialization of the Prophetic: Faith as Merchandise",
      summary:
        "How sacred blessings, deliverance, and divine counsel have been transformed into transactional commodities. An unflinching exposure of spiritual extortion and the prosperity of deceit.",
      pages: "pp. 141–182",
    },
    {
      num: "Chapter 06",
      title: "Infiltration: How Distortions Enter Modern Churches",
      summary:
        "Distortions rarely arrive shouting heresy; they enter quietly under the guise of zeal and supernatural demonstration, gradually blinding leadership and displacing Christ-centered worship.",
      pages: "pp. 183–218",
    },
    {
      num: "Chapter 07",
      title: "The Angel with the Drawn Sword: Divine Resistance",
      summary:
        "The dramatic moment on the road: God resists Balaam through an angel with a drawn sword and the mouth of a donkey. Understanding how divine judgment confronts compromised spiritual leaders.",
      pages: "pp. 219–254",
    },
    {
      num: "Chapter 08",
      title: "Restoring Purity: A Church Led by God's True Voice",
      summary:
        "A practical, urgent roadmap for pastors, leaders, and believers to reclaim biblical purity, institute accountability, and raise prophets who tremble at God's word rather than gold.",
      pages: "pp. 255–298",
    },
  ];

  const currentFormat = formats.find((f) => f.id === selectedFormat) || formats[0];
  const totalPrice = (currentFormat.price * quantity).toFixed(2);

  // Generate Shopify Checkout Permalink
  const shopifyCheckoutUrl = `https://${shopifyStore}/cart/${currentFormat.variantId}:${quantity}?checkout`;

  const handleProceedToShopify = () => {
    if (shopifyStore.includes("myshopify.com") && !process.env.NEXT_PUBLIC_SHOPIFY_STORE) {
      setCheckoutModalOpen(true);
    } else {
      window.location.href = shopifyCheckoutUrl;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F5EE] text-navy-950 flex flex-col selection:bg-gold-500 selection:text-white">
      <Navbar />

      <main className="flex-1">
        {/* ===================== HERO / 3D BOOK SHOWCASE ===================== */}
        <section className="bg-[#081726] text-white pt-8 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28 relative overflow-hidden">
          {/* Ambient Lighting */}
          <div className="absolute top-1/4 -right-10 w-[500px] h-[500px] bg-sky-900/25 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-10 w-[400px] h-[400px] bg-gold-600/15 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
            {/* Breadcrumb Navigation */}
            <div className="mb-8">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 hover:text-gold-400 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Overview</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              
              {/* Left Column: Realistic 3D Book Presentation */}
              <div className="lg:col-span-5 flex flex-col items-center">
                <div className="relative w-full max-w-[280px] sm:max-w-[340px] aspect-[1/1.49] rounded-r-2xl rounded-l-sm shadow-[25px_30px_70px_rgba(0,0,0,0.85)] overflow-hidden border-l-[7px] border-l-[#21160b] border-t border-r border-b border-white/20 transform lg:-rotate-2 hover:rotate-0 transition-transform duration-500 group">
                  <Image
                    src="/assets/book-cover.png"
                    alt="Prophets with the Spirit of Balaam by Chris E. Anthony Gankon"
                    fill
                    priority
                    className="object-cover"
                  />
                  {/* Spine depth shadow */}
                  <div className="absolute inset-y-0 left-0 w-3 sm:w-4 bg-gradient-to-r from-black/60 via-black/25 to-transparent pointer-events-none" />
                  {/* Subtle surface lighting sheen */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/25 via-transparent to-white/10 pointer-events-none" />
                </div>

                <div className="flex items-center gap-2 mt-5 text-[10px] sm:text-[11px] font-bold tracking-widest uppercase text-gold-400 text-center">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>AUTHOR'S OFFICIAL EDITION</span>
                </div>

                {/* Free Excerpt Preview Trigger */}
                <button
                  type="button"
                  onClick={() => setExcerptModalOpen(true)}
                  className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-gold-400 hover:text-gold-300 underline underline-offset-4 transition-colors"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Read Chapter 1 Excerpt Online</span>
                </button>
              </div>

              {/* Right Column: Title, Synopsis, Format Selectors & Shopify Order */}
              <div className="lg:col-span-7 space-y-6 sm:space-y-8">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 border border-gold-400/40 px-3 py-1 rounded text-[10px] sm:text-[11px] font-semibold tracking-widest text-gold-300 uppercase">
                    <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                    <span>NEW MONOGRAPH RELEASE</span>
                  </div>

                  <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
                    Prophets with the <span className="text-gold-400">Spirit of Balaam</span>
                  </h1>

                  <p className="text-base sm:text-lg lg:text-xl font-serif italic text-gold-300/95 font-light leading-snug">
                    Exposing Deceptive Revelation, Seductive Spirituality &amp; the Commercialization of the Prophetic
                  </p>

                  <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-slate-300 pt-1">
                    WRITTEN BY: <strong className="text-gold-400">CHRIS E. ANTHONY GANKON (Ph.D)</strong>
                  </p>
                </div>

                {/* Synopsis / Blurb from Back Cover */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-5 sm:p-6 space-y-3">
                  <p className="text-xs sm:text-sm text-slate-200 font-light leading-relaxed">
                    <strong className="text-white font-medium">Prophets with the Spirit of Balaam</strong> exposes a sobering truth: not every prophetic voice speaks of God — some are driven by the same ancient spirit that corrupted Balaam. With piercing clarity and biblical depth, this book traces how genuine spiritual gifting can be twisted by greed, ambition, and compromise, turning what should be a holy calling into a tool for personal gain.
                  </p>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Drawing from the dramatic account of Balaam in the book of Numbers alongside modern patterns in today's prophetic culture, this work uncovers the subtle tactics of seductive spirituality, manipulation, moral flexibility, deceptive revelation, and the commercialization of the prophetic.
                  </p>
                </div>

                {/* Format Selector Cards */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between text-xs font-bold tracking-widest uppercase text-slate-300">
                    <span>Choose Edition</span>
                    <span className="text-gold-400 font-normal">All editions ship worldwide</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {formats.map((fmt) => (
                      <button
                        key={fmt.id}
                        type="button"
                        onClick={() => setSelectedFormat(fmt.id)}
                        className={`text-left p-4 rounded-xl border transition-all relative ${
                          selectedFormat === fmt.id
                            ? "border-gold-400 bg-white/10 ring-2 ring-gold-400/40 shadow-lg"
                            : "border-slate-700/80 bg-slate-900/40 hover:bg-white/5"
                        }`}
                      >
                        {fmt.badge && (
                          <span className="absolute -top-2.5 right-3 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-gold-500 text-navy-950 shadow-sm">
                            {fmt.badge}
                          </span>
                        )}
                        <div className="text-xs font-bold text-white mb-1">{fmt.name}</div>
                        <div className="text-lg font-bold text-gold-400 mb-1">
                          ${fmt.price.toFixed(2)}
                        </div>
                        <p className="text-[11px] text-slate-300/80 leading-snug">
                          {fmt.weight}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Selected Edition Highlights */}
                <div className="bg-[#FAF8F5]/10 border border-gold-400/20 rounded-2xl p-4 sm:p-5 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gold-400 block">
                    Edition Specification
                  </span>
                  <p className="text-xs sm:text-sm text-slate-200 font-light leading-relaxed">
                    {currentFormat.description}
                  </p>
                </div>

                {/* Quantity & Order Button (Shopify Guest Checkout) */}
                <div className="space-y-4 pt-2">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                    {/* Quantity Picker */}
                    <div className="flex items-center justify-between sm:justify-start border border-slate-700 bg-navy-950/80 rounded-full px-4 py-2.5 sm:py-2">
                      <span className="text-xs text-slate-400 mr-3 uppercase font-semibold">Qty</span>
                      <button
                        type="button"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="text-white hover:text-gold-400 text-lg font-bold px-2 touch-manipulation"
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="px-3 text-sm font-bold text-white">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => setQuantity(quantity + 1)}
                        className="text-white hover:text-gold-400 text-lg font-bold px-2 touch-manipulation"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    {/* Primary Order Button */}
                    <button
                      type="button"
                      onClick={handleProceedToShopify}
                      className="flex-1 inline-flex items-center justify-center gap-3 bg-gold-500 hover:bg-gold-400 active:bg-gold-600 text-navy-950 px-8 py-4 rounded-full text-sm font-semibold transition-all shadow-xl hover:shadow-gold-500/25 group touch-manipulation"
                    >
                      <ShoppingBag className="w-4 h-4 text-navy-950" />
                      <span>Order Now · ${totalPrice} USD</span>
                      <ArrowRight className="w-4 h-4 text-navy-950 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>

                  {/* Guest Checkout Assurance */}
                  <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-slate-300 pt-1">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-gold-400 flex-shrink-0" />
                      <span>No account required · Guest checkout via Shopify</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Truck className="w-4 h-4 text-gold-400 flex-shrink-0" />
                      <span>Tracked DHL / FedEx delivery worldwide</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* ===================== THREE THEMATIC FOUNDATIONS ===================== */}
        <section className="py-16 sm:py-24 bg-white border-b border-cream-200">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
              <span className="text-xs font-bold tracking-widest text-[#C2A25C] uppercase block">
                THEMATIC ARCHITECTURE
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
                Inside the Work: Three Core Revelations
              </h2>
              <p className="text-sm sm:text-base text-slate-600 font-light">
                A fearless dissection of ancient archetypes and their contemporary manifestations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Foundation 1 */}
              <div className="p-8 rounded-3xl bg-[#F8F5EE] border border-cream-300 space-y-4 shadow-sm flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#081726] text-gold-400 flex items-center justify-center">
                    <Flame className="w-6 h-6 text-gold-400" />
                  </div>
                  <h3 className="text-xl font-bold text-navy-900 tracking-tight">
                    The Ancient Archetype of Balaam
                  </h3>
                  <p className="text-xs sm:text-sm text-navy-900/80 leading-relaxed font-light">
                    Numbers 22 proves that authentic spiritual gifting does not guarantee personal righteousness. When gifting is untethered from moral obedience, it becomes susceptible to royal flatterers, cash bounties, and personal advancement.
                  </p>
                </div>
                <div className="pt-4 border-t border-cream-300 text-xs font-semibold text-gold-700">
                  Biblical Analysis · Numbers 22–24
                </div>
              </div>

              {/* Foundation 2 */}
              <div className="p-8 rounded-3xl bg-[#F8F5EE] border border-cream-300 space-y-4 shadow-sm flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#081726] text-gold-400 flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-gold-400" />
                  </div>
                  <h3 className="text-xl font-bold text-navy-900 tracking-tight">
                    The Commercialization of the Prophetic
                  </h3>
                  <p className="text-xs sm:text-sm text-navy-900/80 leading-relaxed font-light">
                    How contemporary church leaders employ seductive spirituality, manipulation, performative theatrics, and transactional 'seed faith' to extract wealth from searching believers while preaching compromise.
                  </p>
                </div>
                <div className="pt-4 border-t border-cream-300 text-xs font-semibold text-gold-700">
                  Contemporary Church Critique
                </div>
              </div>

              {/* Foundation 3 */}
              <div className="p-8 rounded-3xl bg-[#F8F5EE] border border-cream-300 space-y-4 shadow-sm flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#081726] text-gold-400 flex items-center justify-center">
                    <Eye className="w-6 h-6 text-gold-400" />
                  </div>
                  <h3 className="text-xl font-bold text-navy-900 tracking-tight">
                    A Wake-Up Call for Spiritual Purity
                  </h3>
                  <p className="text-xs sm:text-sm text-navy-900/80 leading-relaxed font-light">
                    Bold, insightful, and urgently needed guidelines to restore holy fear, integrity, and discernment to prophetic ministry—rebuilding a church governed by voices aligned with God rather than Balaam.
                  </p>
                </div>
                <div className="pt-4 border-t border-cream-300 text-xs font-semibold text-gold-700">
                  Frameworks for Restoration
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ===================== TABLE OF CONTENTS / CHAPTER BREAKDOWN ===================== */}
        <section className="py-16 sm:py-24 bg-[#F8F5EE]">
          <div className="max-w-4xl mx-auto px-5 sm:px-8">
            <div className="space-y-3 mb-12">
              <span className="text-xs font-bold tracking-widest text-[#C2A25C] uppercase block">
                TABLE OF CONTENTS
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
                Chapter Breakdown
              </h2>
              <p className="text-sm text-slate-600 font-light">
                Structured across 8 comprehensive chapters tracing the biblical text to contemporary ecclesiastical realities.
              </p>
            </div>

            <div className="space-y-4">
              {chapters.map((ch, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-cream-300 rounded-2xl overflow-hidden shadow-sm transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedChapter(expandedChapter === idx ? null : idx)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 touch-manipulation hover:bg-cream-50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-bold text-gold-600 uppercase tracking-wider shrink-0">
                        {ch.num}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-navy-900">
                        {ch.title}
                      </h3>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <span className="text-xs text-slate-400 hidden sm:inline">{ch.pages}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 transition-transform ${
                          expandedChapter === idx ? "rotate-180 text-gold-600" : ""
                        }`}
                      />
                    </div>
                  </button>

                  {expandedChapter === idx && (
                    <div className="px-5 pb-6 sm:px-6 sm:pb-6 text-sm text-navy-900/80 leading-relaxed border-t border-cream-200 pt-4 bg-cream-50/50 animate-in fade-in duration-200">
                      {ch.summary}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== ABOUT THE AUTHOR SPOTLIGHT ===================== */}
        <section className="py-16 sm:py-24 bg-white border-t border-cream-200">
          <div className="max-w-5xl mx-auto px-5 sm:px-8">
            <div className="bg-[#081726] text-white rounded-3xl p-8 sm:p-12 lg:p-16 shadow-2xl relative overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
                
                {/* Author Photo */}
                <div className="md:col-span-4 flex justify-center">
                  <div className="relative w-44 h-44 sm:w-56 sm:h-56 rounded-full overflow-hidden border-4 border-[#C2A25C] shadow-xl">
                    <Image
                      src="/assets/about.png"
                      alt="Chris Enoch Anthony Gankon"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Author Bio Details from Book PDF */}
                <div className="md:col-span-8 space-y-4">
                  <span className="text-xs font-bold tracking-widest text-gold-400 uppercase block">
                    ABOUT THE AUTHOR
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    Chris Enoch Anthony Gankon (Ph.D)
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Chris Enoch Anthony Gankon (Ph.D) is a seasoned intercultural scholar and educator with extensive experience in teaching, research, and leadership. He is the founder and president of the <strong>International Peace and Development Initiative</strong>.
                  </p>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    The nonprofit organization advocates for peace and development projects in Nigeria, Africa, and beyond. He risks his life daily by exposing corruption and terrorism in Nigeria and internationally.
                  </p>
                  <div className="pt-3 flex flex-wrap gap-3">
                    <Link
                      href="/#about"
                      className="inline-flex items-center gap-2 text-xs font-bold text-gold-400 hover:text-gold-300 transition-colors"
                    >
                      <span>Read Full Academic Profile</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <span className="text-slate-600">·</span>
                    <a
                      href="https://intlpeace.org"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
                    >
                      <span>intlpeace.org</span>
                      <ExternalLink className="w-3 h-3 text-gold-400" />
                    </a>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* ===================== BULK & INSTITUTIONAL ADOPTIONS ===================== */}
        <section className="py-16 sm:py-24 bg-[#FAF8F5] border-t border-cream-300">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-8 space-y-3">
                <span className="text-xs font-bold tracking-widest text-[#C2A25C] uppercase block">
                  CHURCH LEADERSHIP · SEMINARIES · BIBLE COLLEGES
                </span>
                <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
                  Bulk Orders for Seminaries &amp; Ministerial Fellowships
                </h3>
                <p className="text-sm sm:text-base text-slate-600 font-light leading-relaxed max-w-2xl">
                  We provide special academic tier discounts (up to 40% off) for orders of 10 or more copies for Bible colleges, seminary cohorts, pastoral retreats, and church study initiatives.
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <Link
                  href="/#contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-navy-900 hover:bg-navy-800 text-white px-8 py-4 rounded-full text-sm font-semibold transition-all shadow-md"
                >
                  <span>Request Institutional Quote</span>
                  <ArrowRight className="w-4 h-4 text-gold-400" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ===================== CHAPTER EXCERPT PREVIEW MODAL ===================== */}
      {excerptModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="bg-[#FAF8F5] text-navy-950 w-full max-w-2xl max-h-[85vh] rounded-3xl p-6 sm:p-10 shadow-2xl relative flex flex-col border border-cream-300">
            <div className="flex items-center justify-between pb-4 border-b border-cream-300">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-gold-600 block">
                  PROLOGUE &amp; SAMPLE EXCERPT
                </span>
                <h3 className="text-xl font-bold text-navy-900">
                  Chapter 1: The Sobering Reality
                </h3>
              </div>
              <button
                onClick={() => setExcerptModalOpen(false)}
                className="p-2 rounded-full hover:bg-cream-200 text-slate-500 transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-6 space-y-4 text-sm sm:text-base leading-relaxed text-navy-900/85 font-serif">
              <p className="first-letter:text-5xl first-letter:font-bold first-letter:text-navy-900 first-letter:float-left first-letter:mr-3 first-letter:leading-none">
                Not every prophetic voice speaks of God. In contemporary religious culture, we have grown accustomed to equating vocal confidence, dramatic stage theatrics, and supernatural assertions with genuine divine commission. We assume that where there is spiritual perception, there must also be godly character.
              </p>
              <p>
                Yet the dramatic narrative of Numbers 22 confronts us with an uncomfortable, haunting truth: genuine spiritual sensitivity can coexist with corrupt motivation. Balaam was no fraud in the crude sense; his eyes were opened, he heard the words of God, and he saw the vision of the Almighty.
              </p>
              <p className="italic text-slate-700 border-l-2 border-[#C2A25C] pl-4 py-2 font-sans text-sm bg-cream-100/60 rounded-r-lg">
                &ldquo;Balaam&apos;s tragedy was not that he lacked spiritual gifting, but that his gifting had a price tag. The moment a prophet begins to calculate what God&apos;s voice is worth in silver and gold, the spirit of Balaam has claimed the pulpit.&rdquo;
              </p>
              <p>
                Today, the subtle tactics of seductive spirituality, manipulation, moral flexibility, and the commercialization of the prophetic are quietly infiltrating congregations across Africa and worldwide. This book is an alarm sounded at midnight: a call to dismantle the commercial bazaar erected in God&apos;s sanctuary and return to voices aligned strictly with the Holy Spirit.
              </p>
            </div>

            <div className="pt-4 border-t border-cream-300 flex items-center justify-between">
              <span className="text-xs text-slate-500 font-sans">
                Excerpt from pages 1–4
              </span>
              <button
                onClick={() => {
                  setExcerptModalOpen(false);
                  setCheckoutModalOpen(true);
                }}
                className="inline-flex items-center gap-2 bg-navy-900 text-white px-5 py-2.5 rounded-full text-xs font-semibold hover:bg-navy-800 transition-colors font-sans"
              >
                <span>Order Full Book (${totalPrice})</span>
                <ArrowRight className="w-3.5 h-3.5 text-gold-400" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================== SHOPIFY GUEST CHECKOUT MODAL ===================== */}
      {checkoutModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="bg-white text-navy-950 w-full max-w-lg rounded-3xl p-6 sm:p-8 shadow-2xl relative space-y-6">
            <button
              onClick={() => setCheckoutModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-cream-100 text-slate-500 transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-gold-100 text-gold-700 text-[10px] font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Shopify Guest Checkout</span>
              </div>
              <h3 className="text-2xl font-bold text-navy-900 tracking-tight">
                Ready for Secure Checkout
              </h3>
              <p className="text-xs text-slate-500">
                You will be transferred directly to Shopify&apos;s checkout page. <strong>No customer login or password is required</strong>.
              </p>
            </div>

            {/* Order Recap */}
            <div className="bg-[#F8F5EE] border border-cream-300 rounded-2xl p-4 space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="font-semibold text-navy-900">{currentFormat.name}</span>
                <span className="font-bold text-navy-900">${currentFormat.price.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-xs text-slate-500">
                <span>Quantity</span>
                <span className="font-semibold text-navy-900">{quantity}</span>
              </div>
              <div className="flex justify-between items-center text-xs text-slate-500">
                <span>Book Title</span>
                <span className="text-navy-900 font-medium text-right text-xs">Prophets with the Spirit of Balaam</span>
              </div>
              <div className="border-t border-cream-300 pt-2 flex justify-between items-center text-base font-bold text-navy-900">
                <span>Total Due</span>
                <span className="text-gold-600">${totalPrice} USD</span>
              </div>
            </div>

            {/* Supported Payment Logos */}
            <div className="text-center space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                Payment methods accepted on Shopify
              </span>
              <div className="flex items-center justify-center gap-3 text-xs font-medium text-slate-600">
                <span className="px-2.5 py-1 bg-slate-100 rounded border border-slate-200">Apple Pay</span>
                <span className="px-2.5 py-1 bg-slate-100 rounded border border-slate-200">Google Pay</span>
                <span className="px-2.5 py-1 bg-slate-100 rounded border border-slate-200">Visa / Mastercard</span>
              </div>
            </div>

            {/* Confirm Checkout Action */}
            <div className="space-y-3">
              <a
                href={shopifyCheckoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-navy-900 hover:bg-navy-800 text-white py-4 rounded-xl text-sm font-semibold transition-all shadow-md"
              >
                <span>Proceed to Shopify Checkout</span>
                <ExternalLink className="w-4 h-4 text-gold-400" />
              </a>

              <button
                type="button"
                onClick={() => setCheckoutModalOpen(false)}
                className="w-full text-center text-xs font-semibold text-slate-500 hover:text-navy-900 py-1"
              >
                Cancel and return to book details
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================== STICKY MOBILE CHECKOUT DOCK ===================== */}
      <div className="lg:hidden sticky bottom-0 z-40 bg-white/95 backdrop-blur-md border-t border-cream-300 px-5 py-3 shadow-[0_-10px_25px_rgba(0,0,0,0.06)] flex items-center justify-between gap-4">
        <div>
          <span className="text-[10px] text-slate-500 uppercase font-semibold block">
            {currentFormat.name}
          </span>
          <span className="text-lg font-bold text-navy-900">${totalPrice} USD</span>
        </div>
        <button
          type="button"
          onClick={handleProceedToShopify}
          className="inline-flex items-center gap-2 bg-gold-500 active:bg-gold-600 text-navy-950 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider shadow-md touch-manipulation"
        >
          <span>Order Now</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <Footer />
    </div>
  );
}
