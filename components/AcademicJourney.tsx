import Image from "next/image";

export default function AcademicJourney() {
  const milestones = [
    {
      badge: "DOCTORAL WORK · IN PROGRESS",
      institution: "Biola University",
      subtitle: "Cook School of Intercultural Studies",
    },
    {
      badge: "M.TH. IN AFRICAN CHRISTIANITY",
      institution: "Daystar University",
      subtitle: "African Christianity",
    },
    {
      badge: "TH.M.",
      institution: "Fuller Theological Seminary",
      subtitle: "Theological studies",
    },
    {
      badge: "B.A.",
      institution: "Public Relations",
      subtitle: "Undergraduate foundation",
    },
  ];

  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-[#F8F5EE] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="space-y-3 sm:space-y-4 mb-12 sm:mb-20 max-w-3xl">
          <span className="text-xs font-bold tracking-widest text-[#C2A25C] uppercase block">
            05 / ACADEMIC JOURNEY
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-navy-900 leading-tight">
            Grounded in study.<br />Open to discovery.
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-navy-900/80 font-normal leading-relaxed">
            An interdisciplinary foundation in theology, intercultural studies and communication.
          </p>
        </div>

        {/* Mobile Header Cap illustration */}
        <div className="lg:hidden flex justify-center mb-8">
          <div className="relative w-36 h-36 drop-shadow-xl">
            <Image
              src="/assets/A_Black_Graduation_Cap_With_Gold_Tassel_On_A_Transparent_Background_PNG_Images___PNG_Free_Download_-_Pikbest-Photoroom_1.png"
              alt="Academic Graduation Cap"
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* Journey Layout Container */}
        <div className="relative">
          
          {/* Central Graduation Cap & 4 Connecting Vector Lines for Desktop */}
          <div className="hidden lg:flex absolute inset-0 items-center justify-center pointer-events-none z-10">
            {/* Center Cap */}
            <div className="relative w-56 h-56 drop-shadow-2xl z-20">
              <Image
                src="/assets/A_Black_Graduation_Cap_With_Gold_Tassel_On_A_Transparent_Background_PNG_Images___PNG_Free_Download_-_Pikbest-Photoroom_1.png"
                alt="Academic Graduation Cap"
                fill
                className="object-contain"
              />
            </div>

            {/* Line 12: Top-Left Vector Arrow */}
            <div className="absolute top-[18%] left-[34%] w-32 h-28 pointer-events-none">
              <Image
                src="/assets/Line_12.svg"
                alt="Connecting vector arrow"
                fill
                className="object-contain"
              />
            </div>

            {/* Line 13: Top-Right Vector Arrow */}
            <div className="absolute top-[18%] right-[34%] w-32 h-28 pointer-events-none">
              <Image
                src="/assets/Line_13.svg"
                alt="Connecting vector arrow"
                fill
                className="object-contain"
              />
            </div>

            {/* Line 14: Bottom-Left Vector Arrow */}
            <div className="absolute bottom-[20%] left-[36%] w-24 h-20 pointer-events-none">
              <Image
                src="/assets/Line_14.svg"
                alt="Connecting vector arrow"
                fill
                className="object-contain"
              />
            </div>

            {/* Line 15: Bottom-Right Vector Arrow */}
            <div className="absolute bottom-[20%] right-[36%] w-24 h-20 pointer-events-none">
              <Image
                src="/assets/Line_15.svg"
                alt="Connecting vector arrow"
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* 4 Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 lg:gap-32 relative z-0">
            {milestones.map((item, index) => (
              <div
                key={index}
                className="bg-white p-6 sm:p-8 lg:p-10 rounded-2xl border border-cream-300 shadow-sm hover:shadow-md transition-shadow space-y-2.5 sm:space-y-3"
              >
                <span className="text-[10px] sm:text-[11px] font-bold tracking-wider text-[#C2A25C] uppercase block">
                  {item.badge}
                </span>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-navy-900 tracking-tight">
                  {item.institution}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 font-light">
                  {item.subtitle}
                </p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
