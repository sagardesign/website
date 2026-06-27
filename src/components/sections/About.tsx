"use client";

import Fade from "../animations/Fade";

const principles = [
  { title: "Pure Focus", text: "No distractions. Every pixel, node, and line of code exists for a precise purpose." },
  { title: "Rigorous Code", text: "Sub-100ms load times. We optimize geometries, buffers, and caching layers dynamically." },
  { title: "Visual Quiet", text: "Aesthetics of silence. We prioritize clean monochrome grids, layout whitespace, and subtle shadows." },
];

export default function About() {
  return (
    <section id="about" className="py-32 relative overflow-hidden z-10 border-t border-neutral-200/50 dark:border-neutral-850/50">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Badge & Manifesto Title */}
        <div className="max-w-3xl mb-16">
          <Fade direction="up" delay={0.1}>
            <div className="font-mono text-[9px] tracking-widest text-neutral-400 dark:text-neutral-500 uppercase mb-4">
              Manifesto
            </div>
          </Fade>
          <Fade direction="up" delay={0.2}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-heading text-neutral-950 dark:text-white tracking-tighter leading-tight select-none">
              We believe the most memorable digital products are clean, high-performance systems. Less clutter, absolute detail.
            </h2>
          </Fade>
        </div>

        {/* Detailed Grid split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 border-t border-neutral-200/55 dark:border-neutral-800/40">
          {/* Narrative description */}
          <div className="lg:col-span-5">
            <Fade direction="up" delay={0.3}>
              <p className="text-neutral-500 dark:text-neutral-400 text-sm sm:text-base leading-relaxed">
                Sagar.design is an elite creative studio designed at the intersection of aesthetic design and product engineering. We write high-fidelity components, build interactive WebGL environments, and structure clean codebase hierarchies.
              </p>
            </Fade>
          </div>

          {/* Pillars List */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            {principles.map((pr, idx) => (
              <Fade key={pr.title} direction="up" delay={0.3 + idx * 0.1}>
                <div className="flex gap-4">
                  <div className="font-mono text-xs text-neutral-400 dark:text-neutral-500 pt-0.5">
                    0{idx + 1}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-neutral-900 dark:text-white uppercase tracking-wider mb-2">
                      {pr.title}
                    </h3>
                    <p className="text-neutral-500 dark:text-neutral-400 text-xs sm:text-sm leading-relaxed">
                      {pr.text}
                    </p>
                  </div>
                </div>
              </Fade>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
