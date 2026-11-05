import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24 lg:py-32 bg-[#F8F5EE] relative overflow-hidden">
      {/* Decorative Background Lines matching Figma Frame_4708 */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center opacity-70">
        <div className="relative w-full max-w-[1400px] h-[550px] sm:h-[650px]">
          <Image
            src="/assets/Frame_4708.svg"
            alt="Background decorative line pattern"
            fill
            className="object-contain object-center"
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">



        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">

          {/* Left Column: Framed Portrait */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative p-2 sm:p-2.5 rounded-2xl border-2 border-[#C2A25C] bg-white shadow-xl max-w-md mx-auto lg:mx-0">
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden">
                <Image
                  src="/assets/about.png"
                  alt="Chris Enoch Anthony Gankon"
                  fill
                  className="object-cover object-top"
                />
              </div>
            </div>

            {/* Scholarship Badge below image */}
            <div className="bg-[#EFE9DC] border border-[#DDD5C5] rounded-xl p-3.5 sm:p-4 max-w-md mx-auto lg:mx-0 shadow-sm">
              <span className="block text-[10px] sm:text-[11px] font-semibold tracking-wider text-navy-900/60 uppercase mb-0.5 sm:mb-1">
                2018–2025
              </span>
              <p className="text-sm sm:text-base font-bold text-navy-900">
                Biola Global Leader Scholarship
              </p>
            </div>
          </div>

          {/* Right Column: Bio Narrative */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-sm sm:text-lg text-navy-900/80 leading-relaxed pt-2">
            {/* Header */}
            <div className="space-y-3 sm:space-y-4 mb-12 sm:mb-16 max-w-3xl">
              <span className="text-xs font-bold tracking-widest text-[#C2A25C] uppercase">
                01 / ABOUT CHRIS
              </span>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-navy-900 leading-tight">
                A life at the intersections.
              </h2>
              <p className="text-lg sm:text-2xl text-navy-900/90 font-medium leading-relaxed">
                Scholarship is most meaningful when it meets the lives, communities and questions of our time.
              </p>
            </div>
            <p>
              Chris is an intercultural scholar and educator in Christian higher education. With over a decade of teaching across Nigeria, Kenya and beyond, his work connects African Christianity, practical ministry and the possibilities of sociopolitical transformation.
            </p>
            <p>
              He is pursuing doctoral work at Biola University&apos;s Cook School of Intercultural Studies, bringing academic inquiry into conversation with missional leadership and public and political discipleship.
            </p>

            <div className="pt-6 border-t border-cream-300 grid grid-cols-3 gap-2 sm:gap-6 text-center sm:text-left">
              <div className="bg-white/70 sm:bg-transparent p-3 sm:p-0 rounded-xl backdrop-blur-sm sm:backdrop-blur-none">
                <span className="block text-2xl sm:text-3xl font-bold text-navy-900">10+</span>
                <span className="text-[10px] sm:text-xs text-navy-900/70 uppercase tracking-wider font-semibold block">
                  Years in Higher Ed
                </span>
              </div>
              <div className="bg-white/70 sm:bg-transparent p-3 sm:p-0 rounded-xl backdrop-blur-sm sm:backdrop-blur-none">
                <span className="block text-2xl sm:text-3xl font-bold text-navy-900">3+</span>
                <span className="text-[10px] sm:text-xs text-navy-900/70 uppercase tracking-wider font-semibold block">
                  Seminaries &amp; Unis
                </span>
              </div>
              <div className="bg-white/70 sm:bg-transparent p-3 sm:p-0 rounded-xl backdrop-blur-sm sm:backdrop-blur-none">
                <span className="block text-2xl sm:text-3xl font-bold text-navy-900">Pan-African</span>
                <span className="text-[10px] sm:text-xs text-navy-900/70 uppercase tracking-wider font-semibold block">
                  Research Scope
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
