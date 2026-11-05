import Image from "next/image";

export default function TeachingFormation() {
  const institutions = [
    {
      number: "01",
      name: "ECWA Theological Seminary, Kagoro",
      image: "/assets/image_1.png",
    },
    {
      number: "02",
      name: "Daystar University",
      image: "/assets/image_2.png",
    },
    {
      number: "03",
      name: "Redeemed Christian Bible College",
      image: "/assets/img3.png",
    },
  ];

  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-[#081726] text-white relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-end mb-12 sm:mb-16">
          <div className="lg:col-span-7 space-y-3 sm:space-y-4">
            <span className="text-xs font-bold tracking-widest text-gold-400 uppercase block">
              06 / TEACHING &amp; FORMATION
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gold-400 leading-tight">
              Across classrooms.<br />Across cultures.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base lg:text-lg text-slate-300 font-light leading-relaxed">
              Over a decade as a lecturer and adjunct instructor across Nigeria, Kenya and beyond, contributing to ecumenical and missiological education in Christian higher education.
            </p>
          </div>
        </div>

        {/* 3 Horizontal Institutional Cards */}
        <div className="space-y-4 sm:space-y-6">
          {institutions.map((item, index) => (
            <div
              key={index}
              className="group relative rounded-2xl overflow-hidden min-h-[90px] py-4 sm:py-0 sm:h-36 lg:h-44 border border-white/10 hover:border-gold-400/50 transition-all flex items-center px-5 sm:px-12 shadow-xl"
            >
              {/* Background Campus Photo with Deep Navy Gradient */}
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-20 sm:opacity-30"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#081726] via-[#081726]/75 to-transparent" />

              {/* Institution Content */}
              <div className="relative z-10 flex items-center gap-4 sm:gap-8 lg:gap-10">
                <span className="text-xs sm:text-base font-bold text-gold-400 tracking-wider">
                  {item.number}
                </span>
                <h3 className="text-lg sm:text-2xl lg:text-3xl font-bold text-white tracking-tight leading-snug">
                  {item.name}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
