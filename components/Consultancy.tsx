import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function Consultancy() {
  const offerings = [
    {
      number: "01",
      title: "Political consultation",
      description: "A reflective space for people interested in politics to explore participation, leadership and the responsibilities of public life.",
      bullets: [
        "Political participation & public leadership",
        "Faith, citizenship & ethical reflection",
        "Understanding social and cultural context",
      ],
      image: "/assets/Consultancy_offering.png",
      reverse: false,
    },
    {
      number: "02",
      title: "Public consultancy",
      description: "Context-sensitive conversations for individuals and organisations thinking through public engagement and their place in the communities they serve.",
      bullets: [
        "Community & institutional engagement",
        "Intercultural understanding & dialogue",
        "Public purpose & responsible communication",
      ],
      image: "/assets/Consultancy_offering_2.png",
      reverse: true,
    },
  ];

  return (
    <section id="consultancy" className="py-16 sm:py-24 lg:py-32 bg-[#F8F5EE] relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8 mb-14 sm:mb-20">
          <div className="space-y-3 sm:space-y-4 max-w-2xl">
            <span className="text-xs font-bold tracking-widest text-gold-600 uppercase block">
              03 / CONSULTANCY
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-navy-900 leading-tight">
              Thoughtful counsel.<br />A wider perspective.
            </h2>
          </div>
          <Link
            href="/consultation"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-navy-900 hover:bg-navy-800 active:bg-navy-950 text-white px-7 py-4 sm:py-3.5 rounded-full text-sm font-semibold transition-all shadow-md self-start md:self-end touch-manipulation"
          >
            <span>Enquire about a consultation</span>
            <ArrowRight className="w-4 h-4 text-gold-400" />
          </Link>
        </div>

        {/* Offerings List */}
        <div className="space-y-16 sm:space-y-24">
          {offerings.map((item, index) => (
            <div
              key={index}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center ${
                item.reverse ? "lg:grid-flow-dense" : ""
              }`}
            >
              {/* Image Column */}
              <div
                className={`lg:col-span-6 relative rounded-2xl overflow-hidden aspect-[16/10] shadow-lg border border-cream-300 ${
                  item.reverse ? "lg:col-start-7" : ""
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Text Column */}
              <div
                className={`lg:col-span-6 space-y-4 sm:space-y-6 ${
                  item.reverse ? "lg:col-start-1" : ""
                }`}
              >
                <span className="text-xs sm:text-sm font-bold text-gold-600 tracking-wider">
                  {item.number}
                </span>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-900 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base lg:text-lg text-navy-900/80 leading-relaxed font-light">
                  {item.description}
                </p>

                {/* Sub-points with arrows */}
                <ul className="space-y-2.5 sm:space-y-3.5 pt-1">
                  {item.bullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-center gap-3 text-sm sm:text-base text-navy-900 font-medium group cursor-pointer py-1 touch-manipulation"
                    >
                      <ArrowUpRight className="w-4 h-4 text-gold-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      <span className="group-hover:text-gold-600 transition-colors">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
