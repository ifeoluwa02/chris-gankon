import Image from "next/image";

export default function TheApproach() {
  const steps = [
    {
      number: "01",
      title: "Listen to the context.",
      description: "Begin with the people, histories and lived realities behind the question.",
    },
    {
      number: "02",
      title: "Bring ideas into dialogue.",
      description: "Make room for scholarship, faith and different perspectives to inform one another.",
    },
    {
      number: "03",
      title: "Connect reflection to practice.",
      description: "Consider what thoughtful understanding can mean for leadership and public service.",
    },
  ];

  return (
    <section className="py-24 sm:py-32 bg-[#F8F5EE] relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="space-y-4 mb-20 max-w-3xl">
          <span className="text-xs font-bold tracking-widest text-gold-600 uppercase block">
            07 / THE APPROACH
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-navy-900 leading-tight">
            Understanding first.<br />Purposeful action next.
          </h2>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Framed Portrait */}
          <div className="lg:col-span-5">
            <div className="relative p-2.5 rounded-2xl border-2 border-gold-500/70 bg-white shadow-xl max-w-md mx-auto lg:mx-0">
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden">
                <Image
                  src="/assets/image_2.png"
                  alt="Chris Enoch Anthony Gankon"
                  fill
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Right Column: 3 Stacked Cards */}
          <div className="lg:col-span-7 space-y-6">
            {steps.map((step, index) => (
              <div
                key={index}
                className="bg-[#EFE9DC]/70 border border-[#DDD5C5] p-8 sm:p-10 rounded-2xl space-y-3 hover:bg-[#EFE9DC] transition-colors"
              >
                <span className="text-sm font-bold text-gold-600 tracking-wider">
                  {step.number}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-base text-navy-900/80 font-light leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}

