export default function Marquee() {
  const items = [
    "ROOTED IN AFRICA",
    "IN DIALOGUE WITH THE WORLD",
    "CHRISTIAN HIGHER EDUCATION",
    "INTERCULTURAL SCHOLARSHIP",
  ];

  return (
    <div className="bg-gold-500 text-navy-950 py-3.5 overflow-hidden border-y border-gold-600/30 select-none">
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {[...Array(4)].map((_, groupIndex) => (
          <div key={groupIndex} className="flex items-center gap-8 px-4">
            {items.map((item, index) => (
              <div key={index} className="flex items-center gap-8">
                <span className="text-xs sm:text-sm font-bold tracking-widest uppercase">
                  {item}
                </span>
                <span className="text-navy-950/60 text-xs">✦</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

