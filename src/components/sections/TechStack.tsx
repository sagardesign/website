"use client";

import Fade from "../animations/Fade";
import { Terminal, Cpu, Database, Layout, Sparkles } from "lucide-react";

const techListRow1 = [
  { name: "Next.js 15", category: "Framework", icon: <Layout size={14} /> },
  { name: "React 19", category: "Library", icon: <Layout size={14} /> },
  { name: "TypeScript", category: "Language", icon: <Terminal size={14} /> },
  { name: "Three.js", category: "WebGL", icon: <Cpu size={14} /> },
  { name: "React Three Fiber", category: "WebGL", icon: <Cpu size={14} /> },
  { name: "GSAP", category: "Animation", icon: <Sparkles size={14} /> },
];

const techListRow2 = [
  { name: "Framer Motion", category: "Animation", icon: <Sparkles size={14} /> },
  { name: "Tailwind CSS v4", category: "Styling", icon: <Layout size={14} /> },
  { name: "Node.js", category: "Backend", icon: <Database size={14} /> },
  { name: "PostgreSQL", category: "Database", icon: <Database size={14} /> },
  { name: "Vercel Edge", category: "Hosting", icon: <Layout size={14} /> },
  { name: "Prisma ORM", category: "Database", icon: <Database size={14} /> },
];

export default function TechStack() {
  return (
    <section id="tech-stack" className="py-24 relative overflow-hidden z-10 border-t border-neutral-200/50 dark:border-neutral-850/50 transition-colors">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        
        {/* Header */}
        <div className="max-w-2xl text-center mx-auto">
          <Fade direction="up" delay={0.1}>
            <div className="font-mono text-[9px] tracking-widest text-neutral-400 dark:text-neutral-500 uppercase mb-4">
              Engine
            </div>
          </Fade>
          <Fade direction="up" delay={0.2}>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-neutral-950 dark:text-white tracking-tight mb-6">
              Our Core Architecture
            </h2>
          </Fade>
          <Fade direction="up" delay={0.3}>
            <p className="text-neutral-900 dark:text-white text-sm leading-relaxed max-w-lg mx-auto">
              We curate lightweight, high-performance libraries and caching strategies to ensure smooth loading experiences across platforms.
            </p>
          </Fade>
        </div>
      </div>

      {/* Infinite Scrolling Marquees in neutral colors */}
      <div className="flex flex-col gap-6 w-full overflow-hidden select-none pointer-events-none opacity-60 dark:opacity-50">
        
        {/* Row 1: Scrolling Left */}
        <div className="relative flex overflow-x-hidden w-full">
          <div className="animate-marquee flex gap-6 whitespace-nowrap py-2 pr-6">
            {[...techListRow1, ...techListRow1, ...techListRow1].map((tech, idx) => (
              <div
                key={`${tech.name}-${idx}`}
                className="inline-flex items-center gap-3 px-5 py-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-100/30 dark:bg-neutral-900/30"
              >
                <div className="text-neutral-900 dark:text-white">
                  {tech.icon}
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold text-neutral-800 dark:text-white font-heading">{tech.name}</div>
                  <div className="text-[8px] font-mono tracking-widest text-neutral-400 dark:text-neutral-500 uppercase mt-0.5">{tech.category}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Scrolling Right */}
        <div className="relative flex overflow-x-hidden w-full">
          <div className="animate-marquee-reverse flex gap-6 whitespace-nowrap py-2 pr-6">
            {[...techListRow2, ...techListRow2, ...techListRow2].map((tech, idx) => (
              <div
                key={`${tech.name}-${idx}`}
                className="inline-flex items-center gap-3 px-5 py-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-100/30 dark:bg-neutral-900/30"
              >
                <div className="text-neutral-900 dark:text-white">
                  {tech.icon}
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold text-neutral-800 dark:text-white font-heading">{tech.name}</div>
                  <div className="text-[8px] font-mono tracking-widest text-neutral-400 dark:text-neutral-500 uppercase mt-0.5">{tech.category}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.33%); }
        }
        @keyframes marquee-reverse {
          0% { transform: translateX(-33.33%); }
          100% { transform: translateX(0%); }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
        .animate-marquee-reverse {
          animation: marquee-reverse 25s linear infinite;
        }
      `}</style>
    </section>
  );
}
