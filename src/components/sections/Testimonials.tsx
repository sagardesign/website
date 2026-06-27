"use client";

import Fade from "../animations/Fade";
import GlassCard from "../cards/GlassCard";
import { Star, MessageSquare } from "lucide-react";

const testimonials = [
  {
    quote: "Sagar and his team are exceptional. They took our complex dashboard and built a front-end interface that is incredibly fast and looks stunning. Highly recommended.",
    author: "Alexander Wright",
    role: "CTO, Linear Dynamics",
    rating: 5,
  },
  {
    quote: "A rare mix of design sensibility and extreme engineering competence. They implemented complex Three.js models and shaders that run seamlessly at 120 FPS.",
    author: "Chloe Henderson",
    role: "Product Designer, Framer Labs",
    rating: 5,
  },
  {
    quote: "The final product blew us away. They rebuilt our core e-commerce templates from scratch, increasing our page loading speeds by 75% and conversions by 40%.",
    author: "Rohan Mehta",
    role: "Founder, Zenith Direct",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 relative overflow-hidden z-10 border-t border-neutral-200/50 dark:border-neutral-850/50 transition-colors">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <Fade direction="up" delay={0.1}>
            <div className="font-mono text-[9px] tracking-widest text-neutral-400 dark:text-neutral-500 uppercase mb-4">
              Feedback
            </div>
          </Fade>
          <Fade direction="up" delay={0.2}>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-neutral-950 dark:text-white tracking-tight mb-6">
              Endorsed by product leaders.
            </h2>
          </Fade>
          <Fade direction="up" delay={0.3}>
            <p className="text-neutral-900 dark:text-white text-sm leading-relaxed">
              We partner with tech-forward companies to build high-performance web products that scale.
            </p>
          </Fade>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <Fade key={t.author} direction="up" delay={0.1 + idx * 0.08}>
              <GlassCard
                tiltActive
                className="h-full flex flex-col justify-between p-8 border border-neutral-200/50 dark:border-neutral-800/40 bg-neutral-100/10 dark:bg-neutral-900/10 hover:border-neutral-950 dark:hover:border-white/20 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-1">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star
                           key={i}
                           size={11}
                           className="fill-neutral-900 text-neutral-900 dark:fill-white dark:text-white"
                        />
                      ))}
                    </div>
                    <MessageSquare size={14} className="text-neutral-300 dark:text-neutral-700" />
                  </div>

                  <blockquote className="text-xs sm:text-sm text-neutral-900 dark:text-white leading-relaxed mb-8 italic">
                    "{t.quote}"
                  </blockquote>
                </div>

                <div className="pt-6 border-t border-neutral-200 dark:border-neutral-800 mt-auto">
                  <div className="text-xs font-bold text-neutral-900 dark:text-white font-heading">{t.author}</div>
                  <div className="text-[9px] font-mono tracking-widest text-neutral-900 dark:text-white uppercase mt-0.5">
                    {t.role}
                  </div>
                </div>
              </GlassCard>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  );
}
