"use client";

import Fade from "../animations/Fade";

const brands = [
  { name: "Acme Corp", style: "font-sans tracking-widest font-extrabold" },
  { name: "Zenith", style: "font-heading font-bold" },
  { name: "Aether AI", style: "font-mono tracking-tighter" },
  { name: "Nova", style: "font-sans italic font-bold tracking-tight" },
  { name: "Linear-D", style: "font-heading uppercase tracking-wide font-medium" },
];

export default function TrustedBy() {
  return (
    <section className="py-12 relative overflow-hidden z-10 border-t border-neutral-200/50 dark:border-neutral-850/50 bg-[#FBFBFB] dark:bg-[#1A1C1F]/40 transition-colors">
      <div className="max-w-7xl mx-auto px-6">
        <Fade direction="up" delay={0.1}>
          <div className="text-center mb-6">
            <span className="font-mono text-[9px] tracking-[0.2em] text-neutral-400 dark:text-neutral-500 uppercase">
              Partners who align on detail
            </span>
          </div>
        </Fade>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-8 items-center justify-items-center opacity-40 dark:opacity-30 hover:opacity-70 transition-opacity duration-500">
          {brands.map((brand, idx) => (
            <Fade key={brand.name} direction="up" delay={0.1 + idx * 0.05}>
              <div className={`text-sm md:text-base font-bold text-neutral-850 dark:text-white uppercase select-none ${brand.style}`}>
                {brand.name}
              </div>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  );
}
