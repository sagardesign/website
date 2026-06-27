"use client";

import { motion } from "framer-motion";
import GlassCard from "../cards/GlassCard";
import MagneticButton from "../layout/MagneticButton";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Fade from "../animations/Fade";

const projects = [
  {
    title: "Nova Analytics",
    category: "SAAS / PRODUCT DESIGN",
    description: "A premium dashboard representing enterprise metrics. Implements high-performance custom canvas charting libraries, deep real-time state synching, and an immersive dark interface.",
    image: "/project_nova.png",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Canvas API"],
    link: "#",
  },
  {
    title: "Apex DeFi Protocol",
    category: "WEB3 / MOBILE WEB",
    description: "A secure digital wallet interface mapping multi-chain transaction flows. Features high-security glassmorphic fields, custom motion transitions, and real-time ledger updates.",
    image: "/project_apex.png",
    tags: ["React", "TypeScript", "Framer Motion", "Tailwind CSS"],
    link: "#",
  },
  {
    title: "Sphere Interactive Portal",
    category: "CREATIVE ENGINEERING / 3D",
    description: "An award-winning interactive WebGL experience mapping network communication infrastructure. Custom three.js shaders and physics-based particle orbits react to cursor clicks.",
    image: "/project_sphere.png",
    tags: ["React Three Fiber", "Three.js", "Shader Material", "GSAP"],
    link: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative overflow-hidden z-10 border-t border-neutral-200/50 dark:border-neutral-850/50 transition-colors">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-xl">
            <Fade direction="up" delay={0.1}>
              <div className="font-mono text-[9px] tracking-widest text-neutral-400 dark:text-neutral-500 uppercase mb-4">
                Selected Work
              </div>
            </Fade>
            <Fade direction="up" delay={0.2}>
              <h2 className="text-3xl sm:text-4xl font-bold font-heading text-neutral-950 dark:text-white tracking-tight">
                Crafted with detail, <br />
                <span className="text-neutral-400 dark:text-neutral-500">engineered for speed.</span>
              </h2>
            </Fade>
          </div>
          <Fade direction="up" delay={0.3}>
            <p className="text-neutral-900 dark:text-white max-w-sm mt-4 md:mt-0 leading-relaxed text-xs sm:text-sm">
              We build digital interfaces that look luxurious, run fluidly, and represent the cutting edge of modern web development.
            </p>
          </Fade>
        </div>

        {/* Staggered Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, idx) => (
            <div
              key={project.title}
              className={idx === 2 ? "md:col-span-2 max-w-4xl mx-auto w-full" : ""}
            >
              <GlassCard
                tiltActive
                className="h-full flex flex-col justify-between group overflow-hidden border border-neutral-200 bg-neutral-900/5 hover:border-neutral-950 dark:hover:border-white/20 transition-all duration-300"
              >
                <div>
                  {/* Image container */}
                  <div className="relative aspect-video rounded-xl overflow-hidden mb-6 border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-w-768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-neutral-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <span className="text-[9px] font-mono tracking-widest bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 px-2.5 py-1 rounded font-semibold uppercase">
                        View Details
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="font-mono text-[9px] tracking-widest text-neutral-400 dark:text-neutral-500 uppercase mb-2">
                    {project.category}
                  </div>
                  <h3 className="text-lg font-bold font-heading text-neutral-900 dark:text-white mb-3 flex items-center gap-1.5 transition-colors duration-300">
                    {project.title}
                    <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 -translate-y-1 group-hover:translate-y-0 group-hover:translate-x-1 transition-all duration-300 text-neutral-400" />
                  </h3>
                  <p className="text-neutral-500 dark:text-neutral-400 text-xs sm:text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                {/* Tech tags and CTA */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-neutral-200 dark:border-neutral-800 mt-auto">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[9px] bg-neutral-150 dark:bg-neutral-850 text-neutral-500 dark:text-neutral-400 px-2 py-0.5 rounded border border-neutral-200 dark:border-neutral-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <MagneticButton>
                    <a
                      href={project.link}
                      className="text-xs font-bold text-neutral-900 dark:text-white hover:text-neutral-500 dark:hover:text-neutral-400 transition-colors"
                    >
                      Read Case
                    </a>
                  </MagneticButton>
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
