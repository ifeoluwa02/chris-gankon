import Image from "next/image";

export default function Scholarship() {
  const areas = [
    {
      number: "01",
      title: "African Christianity",
      description: "Exploring Christian faith as it is lived, expressed and understood in African contexts.",
      image: "/assets/Frame_4702.png",
    },
    {
      number: "02",
      title: "Pentecostalism",
      description: "Considering the movements, communities and practices shaping contemporary Christianity.",
      image: "/assets/Frame_4702_2.png",
    },
    {
      number: "03",
      title: "Sociopolitical transformation",
      description: "Examining the relationship between faith, citizenship and the renewal of public life.",
      image: "/assets/Frame_4702_3.png",
    },
    {
      number: "04",
      title: "Missional leadership",
      description: "Connecting intercultural understanding with the formation of leaders for service.",
      image: "/assets/Frame_4702_4.png",
    },
  ];

  return (
    <section id="scholarship" className="py-16 sm:py-24 lg:py-32 bg-[#081726] text-white relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8 mb-10 sm:mb-16">
          <div className="max-w-xl">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gold-400 leading-tight">
              The questions that connect the work.
            </h2>
          </div>
          <div className="space-y-1">
            <span className="text-xs font-bold tracking-widest text-gold-300 uppercase block">
              02 / SCHOLARSHIP &amp; INQUIRY
            </span>
            <p className="text-xs sm:text-sm text-slate-300">
              The intellectual threads that connect the work.
            </p>
          </div>
        </div>

        {/* Responsive Cards: Smooth horizontal swipe on mobile, grid on tablets/desktop */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-6 -mx-5 px-5 sm:mx-0 sm:px-0 scrollbar-none">
          {areas.map((area, index) => (
            <div
              key={index}
              className="snap-center shrink-0 w-[280px] sm:w-auto group relative rounded-2xl overflow-hidden aspect-[3/4] flex flex-col justify-end p-5 sm:p-6 border border-white/10 hover:border-gold-400/50 transition-all duration-300 shadow-2xl"
            >
              {/* Card Background Image with Gradient Overlay */}
              <Image
                src={area.image}
                alt={area.title}
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081726] via-[#081726]/80 to-transparent" />

              {/* Card Content */}
              <div className="relative z-10 space-y-2 sm:space-y-3">
                <span className="text-xs font-bold text-gold-400 tracking-wider">
                  {area.number}
                </span>
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white tracking-tight leading-snug">
                  {area.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  {area.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Swipe Hint */}
        <div className="sm:hidden flex items-center justify-center gap-1.5 pt-4 text-[11px] text-slate-400">
          <span>Swipe to explore scholarship themes</span>
          <span className="text-gold-400">→</span>
        </div>

      </div>
    </section>
  );
}
