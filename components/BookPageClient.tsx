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

export default function BookPage() {
  const [selectedFormat, setSelectedFormat] = useState<string>("hardcover");
  const [quantity, setQuantity] = useState<number>(1);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState<boolean>(false);
  const [excerptModalOpen, setExcerptModalOpen] = useState<boolean>(false);
  const [expandedChapter, setExpandedChapter] = useState<number | null>(null);

  // Shopify Store configuration (can be updated via environment variable)
  const shopifyStore = process.env.NEXT_PUBLIC_SHOPIFY_STORE || "chris-gankon.myshopify.com";

  const formats: BookFormat[] = [
    {
      id: "hardcover",
      name: "Collector's Hardcover",
      price: 34.99,
      badge: "Most Popular",
      weight: "Heavyweight Clothbound · Ribbon Marker",
      description: "Embossed gold foil lettering on midnight navy linen, featuring archival-grade acid-free paper.",
      variantId: "472910381001",
    },
    {
      id: "paperback",
      name: "Standard Paperback",
      price: 24.99,
      weight: "Durable Soft-Touch Matte",
      description: "Designed for study groups, classrooms, and everyday marginalia with lay-flat binding.",
      variantId: "472910381002",
    },
    {
      id: "digital",
      name: "Digital Suite (ePub + PDF)",
      price: 14.99,
      badge: "Instant Delivery",
      weight: "Digital Download · DRM-Free",
      description: "Immediate download formatted for Kindle, Apple Books, Kobo, tablets, and PDF annotation.",
      variantId: "472910381003",
    },
  ];

  const chapters = [
    {
      num: "Chapter 01",
      title: "The African Theological Horizon",
      summary: "Examining the lived realities of faith across urban and rural African landscapes, breaking free from inherited colonial paradigms to understand indigenous Christian vitality.",
      pages: "pp. 1–34",
    },
    {
      num: "Chapter 02",
      title: "Pentecostalism as Public Movement",
      summary: "How contemporary charismatic communities in Nigeria, Kenya, and Ghana are reshaping civic conscience, enterprise, and social welfare.",
      pages: "pp. 35–78",
    },
    {
      num: "Chapter 03",
      title: "The Scholar at the Crossroad",
      summary: "Bridging the traditional divide between seminary academic rigor, ecclesiastical pulpits, and grassroots community organizing.",
      pages: "pp. 79–112",
    },
    {
      num: "Chapter 04",
      title: "Political Discipleship & Public Ethics",
      summary: "A biblical and sociological framework for believers entering statecraft, civil service, policy advocacy, and public accountability.",
      pages: "pp. 113–158",
    },
    {
      num: "Chapter 05",
      title: "Intercultural Formation for the Next Era",
      summary: "Cultivating leaders capable of navigating ethnic pluralism, global institutional dynamics, and generational transition.",
      pages: "pp. 159–204",
    },
    {
      num: "Chapter 06",
      title: "A Continuing Dialogue: The Way Forward",
      summary: "Actionable manifestos for theological institutions, civic mentors, and young African changemakers poised for the global stage.",
      pages: "pp. 205–242",
    },
  ];

  const currentFormat = formats.find((f) => f.id === selectedFormat) || formats[0];
  const totalPrice = (currentFormat.price * quantity).toFixed(2);

  // Generate Shopify Checkout Permalink
  // In Shopify, hitting /cart/{variant_id}:{quantity}?checkout triggers guest checkout natively
  const shopifyCheckoutUrl = `https://${shopifyStore}/cart/${currentFormat.variantId}:${quantity}?checkout`;

  const handleProceedToShopify = () => {
    // If running in development with dummy ID, open modal to show how checkout parameters work
    // In production with live store domain, it redirects to the URL:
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
        {/* ===================== HERO / SHOWCASE ===================== */}
        <section className="bg-[#081726] text-white pt-8 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28 relative overflow-hidden">
          {/* Subtle ambient lighting */}
          <div className="absolute top-1/4 -right-10 w-[500px] h-[500px] bg-sky-900/25 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-10 w-[400px] h-[400px] bg-gold-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
            {/* Breadcrumb */}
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
              {/* Left Column: 3D Book Presentation */}
              <div className="lg:col-span-5 flex flex-col items-center">
                <div className="relative w-full max-w-[280px] sm:max-w-[340px] aspect-[1/1.42] bg-[#F7F4EB] text-navy-950 p-6 sm:p-9 rounded-r-2xl rounded-l-md shadow-[25px_30px_70px_rgba(0,0,0,0.7)] flex flex-col justify-between border-l-[6px] border-l-[#C2B79E] border border-[#E5DFC9] transform lg:-rotate-2 hover:rotate-0 transition-transform duration-500">
                  {/* Spine Highlight Shadow */}
                  <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/20 to-transparent pointer-events-none" />

                  {/* Top Author Metadata */}
                  <div className="flex justify-between items-start">
                    <div className="text-[10px] sm:text-[11px] font-bold tracking-widest uppercase text-navy-900/80 leading-tight">
                      CHRIS ENOCH<br />ANTHONY GANKON
                    </div>
                    <span className="text-[9px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-gold-400/20 text-navy-900 border border-gold-400/40">
                      NEW RELEASE
                    </span>
                  </div>

                  {/* Title & Arch Motif */}
                  <div className="space-y-4 my-auto text-center py-6">
                    <h1 className="text-4xl sm:text-5xl font-serif font-normal text-navy-900 tracking-tight leading-none">
                      New<br />book.
                    </h1>
                    <div className="w-28 sm:w-36 h-14 sm:h-16 mx-auto relative opacity-85">
                      <Image
                        src="/assets/Book_motif.svg"
                        alt="Book motif"
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>

                  {/* Subtitle & details */}
                  <div className="space-y-1 text-center">
                    <div className="text-[9px] sm:text-[10px] font-bold tracking-widest uppercase text-navy-900/60">
                      FAITH · CULTURE · PUBLIC LIFE
                    </div>
                    <div className="text-[8px] sm:text-[9px] font-medium tracking-wider text-slate-500 uppercase">
                      INTERCULTURAL MONOGRAPH SERIES
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-4 text-[10px] sm:text-[11px] font-semibold tracking-widest uppercase text-slate-400 text-center">
                  <span>TYPOGRAPHIC CONCEPT · NOT FINAL COVER ART</span>
                </div>

                {/* Free Preview Trigger */}
                <button
                  type="button"
                  onClick={() => setExcerptModalOpen(true)}
                  className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-gold-400 hover:text-gold-300 underline underline-offset-4 transition-colors"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Read Chapter 1 Excerpt Online</span>
                </button>
              </div>

              {/* Right Column: Title, Format Selectors & Shopify Checkout Trigger */}
              <div className="lg:col-span-7 space-y-6 sm:space-y-8">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 border border-gold-400/40 px-3 py-1 rounded text-[10px] sm:text-[11px] font-semibold tracking-widest text-gold-300 uppercase">
                    <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                    <span>AUTHORITATIVE EDITION</span>
                  </div>

                  <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gold-400 leading-[1.05]">
                    A New Chapter.<br />A Continuing Dialogue.
                  </h2>

                  <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed max-w-2xl">
                    By <strong>Chris Enoch Anthony Gankon</strong>. A seminal exploration bridging African Christianity, intercultural scholarship, and ethical leadership in the public square.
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

                {/* Selected Edition Details */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5 space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-gold-400 block">
                    Edition Highlights
                  </span>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    {currentFormat.description}
                  </p>
                </div>

                {/* Quantity & Checkout Actions (Direct to Shopify Guest Checkout) */}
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
                      <span>No account required · Guest checkout</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Truck className="w-4 h-4 text-gold-400 flex-shrink-0" />
                      <span>Tracked DHL / FedEx worldwide</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* ===================== THE THREE CORE PILLARS ===================== */}
        <section className="py-16 sm:py-24 bg-white border-b border-cream-200">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
              <span className="text-xs font-bold tracking-widest text-gold-600 uppercase block">
                THEMATIC ARCHITECTURE
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
                Inside the Monograph: Three Foundations
              </h2>
              <p className="text-sm sm:text-base text-slate-600 font-light">
                Developed over a decade of field research, seminar dialogues, and public engagement.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 rounded-2xl bg-[#F8F5EE] border border-cream-300 space-y-4">
                <div className="w-10 h-10 rounded-full bg-navy-900 text-gold-400 flex items-center justify-center font-bold text-sm">
                  01
                </div>
                <h3 className="text-xl font-bold text-navy-900">
                  African Ecclesial Reality
                </h3>
                <p className="text-sm text-navy-900/80 leading-relaxed font-light">
                  A grounded reassessment of contemporary African Pentecostal and historic church movements—moving beyond superficial caricatures to probe real community transformation.
                </p>
              </div>

              <div className="p-8 rounded-2xl bg-[#F8F5EE] border border-cream-300 space-y-4">
                <div className="w-10 h-10 rounded-full bg-navy-900 text-gold-400 flex items-center justify-center font-bold text-sm">
                  02
                </div>
                <h3 className="text-xl font-bold text-navy-900">
                  Public &amp; Political Ethics
                </h3>
                <p className="text-sm text-navy-900/80 leading-relaxed font-light">
                  Practical guidelines for public discipleship: how Christian conviction speaks meaningfully to governance, social justice, resource stewardship, and institutional integrity.
                </p>
              </div>

              <div className="p-8 rounded-2xl bg-[#F8F5EE] border border-cream-300 space-y-4">
                <div className="w-10 h-10 rounded-full bg-navy-900 text-gold-400 flex items-center justify-center font-bold text-sm">
                  03
                </div>
                <h3 className="text-xl font-bold text-navy-900">
                  Intercultural Leadership
                </h3>
                <p className="text-sm text-navy-900/80 leading-relaxed font-light">
                  Tools for educators and mentors forming leaders who bridge ethnic divides, foster ecumenical dialogue, and represent the African voice in global intellectual circles.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== TABLE OF CONTENTS ===================== */}
        <section className="py-16 sm:py-24 bg-[#F8F5EE]">
          <div className="max-w-4xl mx-auto px-5 sm:px-8">
            <div className="space-y-3 mb-12">
              <span className="text-xs font-bold tracking-widest text-gold-600 uppercase block">
                TABLE OF CONTENTS
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
                Chapter Breakdown
              </h2>
              <p className="text-sm text-slate-600 font-light">
                An interdisciplinary journey structured across 6 core chapters (242 pages).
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
                      <span className="text-xs font-bold text-gold-600 uppercase tracking-wider">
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
                    <div className="px-5 pb-6 sm:px-6 sm:pb-6 text-sm text-navy-900/80 leading-relaxed border-t border-cream-200 pt-4 bg-cream-50/50">
                      {ch.summary}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== PRAISE & TESTIMONIALS ===================== */}
        <section className="py-16 sm:py-24 bg-white border-t border-cream-200">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
              <span className="text-xs font-bold tracking-widest text-gold-600 uppercase block">
                EARLY PRAISE &amp; ENDORSEMENTS
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
                What Scholars &amp; Leaders Are Saying
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-[#F8F5EE] p-8 rounded-2xl border border-cream-300 space-y-4 flex flex-col justify-between">
                <p className="text-sm sm:text-base font-serif italic text-navy-900 leading-relaxed">
                  &ldquo;Chris Gankon offers a rare, lucid synthesis of theological conviction and hardheaded sociological observation. Essential reading for all who care about the future of faith in the Global South.&rdquo;
                </p>
                <div className="pt-4 border-t border-cream-300">
                  <h4 className="text-xs font-bold text-navy-900 uppercase tracking-wider">
                    Dr. Kwame Mensah
                  </h4>
                  <p className="text-xs text-slate-500">
                    Professor of Intercultural Studies, Nairobi
                  </p>
                </div>
              </div>

              <div className="bg-[#F8F5EE] p-8 rounded-2xl border border-cream-300 space-y-4 flex flex-col justify-between">
                <p className="text-sm sm:text-base font-serif italic text-navy-900 leading-relaxed">
                  &ldquo;A refreshing and urgent call for Christians in Africa to inhabit the political realm not with entitlement, but with sacrificial wisdom and public integrity.&rdquo;
                </p>
                <div className="pt-4 border-t border-cream-300">
                  <h4 className="text-xs font-bold text-navy-900 uppercase tracking-wider">
                    Rt. Rev. E. A. Adebayo
                  </h4>
                  <p className="text-xs text-slate-500">
                    Episcopal Chancellor &amp; Public Policy Fellow
                  </p>
                </div>
              </div>

              <div className="bg-[#F8F5EE] p-8 rounded-2xl border border-cream-300 space-y-4 flex flex-col justify-between">
                <p className="text-sm sm:text-base font-serif italic text-navy-900 leading-relaxed">
                  &ldquo;Clear, compelling, and pastorally sensitive. Gankon bridges the classroom and the street with remarkable grace and intellectual honesty.&rdquo;
                </p>
                <div className="pt-4 border-t border-cream-300">
                  <h4 className="text-xs font-bold text-navy-900 uppercase tracking-wider">
                    Prof. Sarah Jenkins
                  </h4>
                  <p className="text-xs text-slate-500">
                    Cook School of Intercultural Studies, Biola University
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== INSTITUTIONAL & BULK ORDERS ===================== */}
        <section className="py-16 sm:py-24 bg-[#081726] text-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-8 space-y-4">
                <span className="text-xs font-bold tracking-widest text-gold-400 uppercase block">
                  COURSE ADOPTIONS · SEMINARY LIBRARIES · BOOK CLUBS
                </span>
                <h3 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  Ordering for Your University, Church or Seminary?
                </h3>
                <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed max-w-2xl">
                  We provide special academic tier pricing (up to 40% discount) for orders of 10+ copies, alongside complimentary instructor desk copies and discussion guides for faculty.
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <Link
                  href="/#contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gold-500 hover:bg-gold-400 active:bg-gold-600 text-navy-950 px-8 py-4 rounded-full text-sm font-semibold transition-all shadow-lg"
                >
                  <span>Request Bulk Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ===================== SHOPIFY GUEST CHECKOUT MODAL / POPUP ===================== */}
      {checkoutModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="bg-white text-navy-950 w-full max-w-lg rounded-3xl p-6 sm:p-8 shadow-2xl relative space-y-6">
            <button
              onClick={() => setCheckoutModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-cream-100 text-slate-500"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-gold-100 text-gold-700 text-[10px] font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Shopify Guest Checkout</span>
              </div>
              <h3 className="text-2xl font-bold text-navy-900">
                Ready for Secure Checkout
              </h3>
              <p className="text-xs text-slate-500">
                You will be transferred directly to Shopify&apos;s checkout page. <strong>No password or customer login is required</strong>.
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
                <span>Shipping</span>
                <span className="text-emerald-700 font-medium">Calculated at checkout</span>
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

      {/* ===================== CHAPTER EXCERPT PREVIEW MODAL ===================== */}
      {excerptModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="bg-[#FAF8F5] text-navy-950 w-full max-w-2xl max-h-[85vh] rounded-3xl p-6 sm:p-10 shadow-2xl relative flex flex-col">
            <div className="flex items-center justify-between pb-4 border-b border-cream-300">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-gold-600 block">
                  SAMPLE EXCERPT
                </span>
                <h3 className="text-xl font-bold text-navy-900">
                  Chapter 1: The African Theological Horizon
                </h3>
              </div>
              <button
                onClick={() => setExcerptModalOpen(false)}
                className="p-2 rounded-full hover:bg-cream-200 text-slate-500"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-6 space-y-4 text-sm sm:text-base leading-relaxed text-navy-900/85 font-serif">
              <p className="first-letter:text-5xl first-letter:font-bold first-letter:text-navy-900 first-letter:float-left first-letter:mr-3 first-letter:leading-none">
                Christian scholarship in Africa has long arrived at an unavoidable intersection. For decades, the dominant academic centers of the Global North formulated the questions, curated the bibliographies, and arbitrated the legitimacy of African religious expression.
              </p>
              <p>
                Yet across the vibrant prayer camps of Nairobi, the lively seminary lecture halls of Kagoro, and the bustling public markets of Lagos, the church in Africa is not a passive recipient of external dogma. It is a living, pulsating theological reality that challenges our assumptions about modern secularization, communal responsibility, and the nature of public witness.
              </p>
              <p className="italic text-slate-600 border-l-2 border-gold-500 pl-4 py-1 font-sans text-sm">
                &ldquo;To speak of African theology is not to speak of an exotic tributary to a Western mainstream; it is to witness the very epicenter of world Christianity wrestling with poverty, power, and resurrection hope.&rdquo;
              </p>
              <p>
                In this chapter, we investigate what occurs when academic inquiry relinquishes its detachment and sits humbly at the feet of community elders, market women whose faith sustains whole neighborhoods, and young reformers advocating for democratic renewal.
              </p>
            </div>

            <div className="pt-4 border-t border-cream-300 flex items-center justify-between">
              <span className="text-xs text-slate-500 font-sans">
                Excerpt from pages 3–5
              </span>
              <button
                onClick={() => {
                  setExcerptModalOpen(false);
                  setCheckoutModalOpen(true);
                }}
                className="inline-flex items-center gap-2 bg-navy-900 text-white px-5 py-2.5 rounded-full text-xs font-semibold hover:bg-navy-800 transition-colors font-sans"
              >
                <span>Order full book (${totalPrice})</span>
                <ArrowRight className="w-3.5 h-3.5 text-gold-400" />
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
