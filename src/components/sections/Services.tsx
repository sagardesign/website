"use client";

import Fade from "../animations/Fade";
import GlassCard from "../cards/GlassCard";
import { Monitor, Paintbrush, Cpu, Database } from "lucide-react";

const services = [
  {
    icon: <Monitor size={20} className="text-neutral-500 dark:text-neutral-400" />,
    title: "Creative Front-End Engineering",
    description: "Creating responsive, fast loading web applications. Specialized in semantic HTML structures, TS types, and sub-100ms loading speeds.",
    gridSpan: "md:col-span-2",
    deliverables: ["Next.js App Architectures", "Tailwind Design Systems", "High-Fidelity UI Layouts", "Inertial Scroll Animations"],
  },
  {
    icon: <Paintbrush size={20} className="text-neutral-500 dark:text-neutral-400" />,
    title: "UI/UX & Art Direction",
    description: "Designing modern, cinematic interfaces that command user trust. We bridge visual design with solid usability.",
    gridSpan: "md:col-span-1",
    deliverables: ["Interactive Prototypes", "Figma Design Libraries", "Visual Token Schemes", "Responsive UI flow Maps"],
  },
  {
    icon: <Cpu size={20} className="text-neutral-500 dark:text-neutral-400" />,
    title: "Interactive WebGL & 3D",
    description: "Integrating lightweight, GPU-optimized 3D models into your product landing views.",
    gridSpan: "md:col-span-1",
    deliverables: ["React Three Fiber Scenes", "WebGL Buffer Particles", "Rotating Wireframe Shapes", "Interactable Mouse Tracking"],
  },
  {
    icon: <Database size={20} className="text-neutral-500 dark:text-neutral-400" />,
    title: "Full-Stack Product Delivery",
    description: "Building production-ready software solutions from planning to deployment. Optimized for SEO and Vercel edge networks.",
    gridSpan: "md:col-span-2",
    deliverables: ["API Architecture Design", "Database Modeling & ORM", "SEO Vitals Optimization", "Edge Deployment Scripts"],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 relative overflow-hidden z-10 border-t border-neutral-200/50 dark:border-neutral-850/50 bg-[#FAFAD2]/0 transition-colors">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <Fade direction="up" delay={0.1}>
            <div className="font-mono text-[9px] tracking-widest text-neutral-400 dark:text-neutral-500 uppercase mb-4">
              Pillars
            </div>
          </Fade>
          <Fade direction="up" delay={0.2}>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-neutral-950 dark:text-white tracking-tight mb-6">
              Pioneering engineering. Obsessive design.
            </h2>
          </Fade>
          <Fade direction="up" delay={0.3}>
            <p className="text-neutral-900 dark:text-white text-sm leading-relaxed max-w-xl">
              We design digital systems that are fast, accessible, and reflect your product's underlying engineering quality.
            </p>
          </Fade>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <Fade key={service.title} direction="up" delay={0.1 + idx * 0.05} className={service.gridSpan}>
              <GlassCard
                tiltActive
                className="h-full flex flex-col justify-between p-8 border border-neutral-200 bg-neutral-900/5 hover:border-neutral-950 dark:hover:border-white/20 transition-all"
              >
                <div>
                  {/* Icon & Title */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center">
                      {service.icon}
                    </div>
                    <h3 className="text-base font-bold font-heading text-neutral-900 dark:text-white">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-neutral-500 dark:text-neutral-400 text-xs sm:text-sm leading-relaxed mb-8">
                    {service.description}
                  </p>
                </div>

                {/* Deliverables tags/lists */}
                <div className="pt-6 border-t border-neutral-200/50 dark:border-neutral-800/30 mt-auto">
                  <div className="text-[9px] font-mono tracking-wider text-neutral-400 dark:text-neutral-500 uppercase mb-3">
                    Key Deliverables
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="text-xs text-neutral-600 dark:text-neutral-350 flex items-center gap-2"
                      >
                        <span className="w-1 h-1 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </GlassCard>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  );
}
