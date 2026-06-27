"use client";

import Fade from "../animations/Fade";
import MagneticCta from "../buttons/MagneticCta";

export default function CTA() {
  return (
    <section className="py-32 relative overflow-hidden z-10 border-t border-neutral-200/50 dark:border-neutral-850/50 transition-colors">
      <div className="max-w-7xl mx-auto px-6 text-center">
        
        <Fade direction="up" delay={0.1}>
          <div className="font-mono text-[9px] tracking-widest text-neutral-400 dark:text-neutral-500 uppercase mb-6">
            Next step
          </div>
        </Fade>
        
        <Fade direction="up" delay={0.2}>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-heading text-neutral-900 dark:text-white tracking-tighter leading-none mb-12 select-none">
            Let's construct <br />
            <span className="text-neutral-900 dark:text-white">something unforgettable.</span>
          </h2>
        </Fade>
        
        <Fade direction="up" delay={0.3}>
          <div className="flex justify-center">
            <MagneticCta href="#contact">
              Initiate Project Request
            </MagneticCta>
          </div>
        </Fade>

      </div>
    </section>
  );
}
