"use client";

import Fade from "../animations/Fade";
import GlassCard from "../cards/GlassCard";
import { Search, Compass, Terminal, ShieldCheck } from "lucide-react";

const steps = [
  {
    phase: "01",
    name: "Discover & Strategy",
    icon: <Search size={18} className="text-neutral-500" />,
    tagline: "Uncovering your competitive edge.",
    description: "We deep dive into your product market, identify aesthetic benchmarks, and map out structured UX wireframes.",
  },
  {
    phase: "02",
    name: "Creative Design",
    icon: <Compass size={18} className="text-neutral-500" />,
    tagline: "Cinematic, user-centric interfaces.",
    description: "We transition wireframes into high-fidelity Figma components, design token libraries, and motion guides.",
  },
  {
    phase: "03",
    name: "Precision Engineering",
    icon: <Terminal size={18} className="text-neutral-500" />,
    tagline: "Sub-100ms performance, semantic markup.",
    description: "We bring layouts to life using optimized React Three Fiber meshes, Next.js routes, and clean TS interfaces.",
  },
  {
    phase: "04",
    name: "Deploy & Optimize",
    icon: <ShieldCheck size={18} className="text-neutral-500" />,
    tagline: "Globally distributed speed.",
    description: "We deploy on edge networks, test Core Web Vitals, and verify full Lighthouse compliance scores.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 relative overflow-hidden z-10 border-t border-neutral-200/50 dark:border-neutral-850/50 transition-colors">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="max-w-2xl mb-20 text-center mx-auto">
          <Fade direction="up" delay={0.1}>
            <div className="font-mono text-[9px] tracking-widest text-neutral-400 dark:text-neutral-500 uppercase mb-4">
              Flow
            </div>
          </Fade>
          <Fade direction="up" delay={0.2}>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-neutral-950 dark:text-white tracking-tight mb-6">
              Our Development Lifecycle
            </h2>
          </Fade>
          <Fade direction="up" delay={0.3}>
            <p className="text-neutral-900 dark:text-white text-sm leading-relaxed max-w-lg mx-auto">
              From strategy session to final deploy, we maintain strict architectural patterns and transparent documentation.
            </p>
          </Fade>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connector Line for Desktop */}
          <div className="absolute top-[2.5rem] left-[4rem] right-[4rem] h-[1px] bg-neutral-200 dark:bg-neutral-800 hidden lg:block z-0 opacity-40" />

          {steps.map((step, idx) => (
            <Fade key={step.phase} direction="up" delay={0.1 + idx * 0.08} className="relative z-10 h-full">
              <GlassCard
                tiltActive
                className="h-full flex flex-col justify-between p-7 hover:border-neutral-950 dark:hover:border-white/20 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className="font-mono text-2xl font-extrabold text-neutral-400 dark:text-neutral-500 tracking-tighter">
                      {step.phase}
                    </div>
                    <div className="w-9 h-9 rounded-full bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center">
                      {step.icon}
                    </div>
                  </div>

                  <h3 className="text-sm font-bold font-heading text-neutral-900 dark:text-white mb-2">
                    {step.name}
                  </h3>
                  <div className="font-mono text-[9px] text-neutral-400 dark:text-neutral-500 uppercase tracking-wider mb-4">
                    {step.tagline}
                  </div>
                  <p className="text-neutral-500 dark:text-neutral-400 text-xs sm:text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </GlassCard>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  );
}
