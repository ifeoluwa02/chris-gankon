import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative bg-[#081726] text-white overflow-hidden pt-8 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28">
      {/* Background subtle radial glow */}
      <div className="absolute top-1/4 right-1/4 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-sky-950/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* ================= LEFT COLUMN: TYPOGRAPHY & CTAs ================= */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8 text-left">
            
            {/* Tag Badge with anchor handles */}
            <div className="inline-flex items-center gap-1.5 sm:gap-2 border border-[#C2A25C] px-3.5 py-1.5 rounded text-[10px] sm:text-[11px] font-semibold tracking-widest text-[#E2B86E] uppercase relative bg-[#081726]/80 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 bg-[#C2A25C] rounded-sm absolute -top-1 -left-1" />
              <span className="w-1.5 h-1.5 bg-[#C2A25C] rounded-sm absolute -top-1 -right-1" />
              <span className="w-1.5 h-1.5 bg-[#C2A25C] rounded-sm absolute -bottom-1 -left-1" />
              <span className="w-1.5 h-1.5 bg-[#C2A25C] rounded-sm absolute -bottom-1 -right-1" />
              SCHOLAR · EDUCATOR · CONSULTANT · AUTHOR
            </div>

            {/* Giant Display Headline matching Figma */}
            <h1 className="text-5xl sm:text-7xl lg:text-[5.5rem] font-bold tracking-tight text-[#C2A25C] leading-[1.02]">
              Faith.<br />
              Culture.<br />
              Public life.
            </h1>

            {/* Subheading & Description */}
            <div className="space-y-2.5 sm:space-y-3 max-w-xl">
              <h2 className="text-xs sm:text-sm font-bold tracking-widest uppercase text-[#C2A25C]/90">
                CHRIS ENOCH ANTHONY GANKON
              </h2>
              <p className="text-sm sm:text-base lg:text-lg text-slate-300 font-light leading-relaxed">
                Bridging academic inquiry, Christian ministry and the public square for thoughtful leadership and meaningful transformation.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 pt-2">
              <Link
                href="#consultancy"
                className="group inline-flex items-center justify-center gap-3 bg-[#C2A25C] hover:bg-[#b3944e] active:bg-[#9f803c] text-navy-950 px-6 py-4 sm:py-3.5 rounded-full text-sm font-semibold transition-all shadow-lg hover:shadow-gold-500/20 touch-manipulation"
              >
                <span>Explore consultations</span>
                <span className="w-7 h-7 rounded-full bg-white text-navy-950 flex items-center justify-center transition-transform group-hover:translate-x-1 shadow-sm">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>

              <Link
                href="#the-book"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 sm:py-3.5 rounded-full border border-slate-600/70 hover:border-[#C2A25C] active:bg-white/5 text-white hover:text-gold-300 text-sm font-medium transition-all touch-manipulation"
              >
                <span>Discover the book</span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </Link>
            </div>

          </div>

          {/* ================= RIGHT COLUMN: PORTRAIT, CONNECTED LINES & BADGES ================= */}
          <div className="lg:col-span-6 relative flex justify-center items-center min-h-[500px] sm:min-h-[560px] lg:min-h-[600px] w-full max-w-[560px] mx-auto select-none">
            
            {/* Center Cutout Portrait of Chris */}
            <div className="relative z-10 w-[280px] sm:w-[350px] lg:w-[380px] aspect-[4/5] mx-auto">
              <Image
                src="/assets/Gemini_Generated_Image_c0qz21c0qz21c0qz-Photoroom_1.png"
                alt="Chris Enoch Anthony Gankon"
                fill
                priority
                className="object-contain object-bottom drop-shadow-2xl"
              />
            </div>

            {/* --- TOP ICON: Podium Icon --- */}
            <div className="absolute top-[4%] sm:top-[6%] left-[30%] sm:left-[32%] z-20 pointer-events-none">
              <Image
                src="/assets/lucide-extended_podium-duotone.svg"
                alt="Podium Icon"
                width={26}
                height={26}
                className="w-6 h-6 sm:w-7 sm:h-7"
              />
            </div>

            {/* --- BADGE 1: Leadership (White Pill) --- */}
            <div className="absolute top-[14%] sm:top-[16%] left-[2%] sm:left-[6%] lg:left-[4%] z-20 flex items-center bg-white text-[#081726] px-4 py-1.5 sm:py-2 rounded-full shadow-xl text-xs sm:text-sm font-semibold tracking-wide">
              <span>Leadership</span>
            </div>

            {/* --- LINE 4: Gold Dashed Curve (from Leadership to Public & Political Mentoring) --- */}
            <div className="absolute top-[17%] sm:top-[18%] left-[20%] sm:left-[22%] w-[210px] sm:w-[280px] lg:w-[310px] z-10 pointer-events-none opacity-90">
              <Image
                src="/assets/Line_4.svg"
                alt="Trajectory Line"
                width={329}
                height={129}
                className="w-full h-auto object-contain"
              />
            </div>

            {/* --- ICON: Lightbulb Icon --- */}
            <div className="absolute top-[23%] sm:top-[25%] right-[6%] sm:right-[10%] z-20 pointer-events-none">
              <Image
                src="/assets/heroicons-outline_light-bulb.svg"
                alt="Lightbulb Icon"
                width={26}
                height={26}
                className="w-6 h-6 sm:w-7 sm:h-7"
              />
            </div>

            {/* --- BADGE 2: Public & Political Mentoring (Gold Pill) --- */}
            <div className="absolute top-[35%] sm:top-[36%] right-[0%] sm:-right-[4%] lg:-right-[2%] z-20 flex items-center bg-[#C2A25C] text-white px-4 py-1.5 sm:py-2 rounded-full shadow-xl text-xs sm:text-sm font-medium tracking-wide">
              <span>Public &amp; Political Mentoring</span>
            </div>

            {/* --- LINE 3: White Dashed Line with Arrow pointing Left across chest --- */}
            <div className="absolute top-[36%] sm:top-[38%] left-[16%] sm:left-[20%] w-[210px] sm:w-[270px] lg:w-[290px] z-15 pointer-events-none opacity-90">
              <Image
                src="/assets/Line_3.svg"
                alt="Connecting Line"
                width={305}
                height={138}
                className="w-full h-auto object-contain"
              />
            </div>

            {/* --- ICON: Graduation Cap Sparkle Icon --- */}
            <div className="absolute top-[52%] sm:top-[53%] left-[10%] sm:left-[8%] lg:left-[6%] z-20 pointer-events-none">
              <Image
                src="/assets/fluent_hat-graduation-sparkle-24-regular.svg"
                alt="Graduation Sparkle Icon"
                width={28}
                height={28}
                className="w-6 h-6 sm:w-7 sm:h-7"
              />
            </div>

            {/* --- BADGE 3: Education (Gold Pill) --- */}
            <div className="absolute top-[60%] sm:top-[61%] left-[8%] sm:left-[8%] lg:left-[6%] z-20 flex items-center bg-[#C2A25C] text-white px-4 sm:px-5 py-1.5 sm:py-2 rounded-full shadow-xl text-xs sm:text-sm font-medium tracking-wide">
              <span>Education</span>
            </div>

            {/* --- LINE 5: Gold Dashed Curve with Arrow pointing Right around waist --- */}
            <div className="absolute top-[62%] sm:top-[64%] left-[20%] sm:left-[22%] w-[180px] sm:w-[230px] lg:w-[250px] z-10 pointer-events-none opacity-90">
              <Image
                src="/assets/Line_5.svg"
                alt="Curved Trajectory Line"
                width={253}
                height={142}
                className="w-full h-auto object-contain"
              />
            </div>

            {/* --- ICON: Megaphone Icon --- */}
            <div className="absolute top-[70%] sm:top-[71%] right-[6%] sm:right-[8%] z-20 pointer-events-none">
              <Image
                src="/assets/mage_megaphone-a.svg"
                alt="Megaphone Icon"
                width={28}
                height={28}
                className="w-6 h-6 sm:w-7 sm:h-7"
              />
            </div>

            {/* --- BADGE 4: Public Consultation (White Pill with Gold Text) --- */}
            <div className="absolute bottom-[8%] sm:bottom-[9%] right-[1%] sm:right-[3%] z-20 flex items-center bg-white text-[#C2A25C] border border-[#C2A25C]/30 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full shadow-xl text-xs sm:text-sm font-semibold tracking-wide">
              <span>Public Consultation</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
