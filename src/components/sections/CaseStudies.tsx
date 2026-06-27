"use client";

import { useState } from "react";
import Fade from "../animations/Fade";
import GlassCard from "../cards/GlassCard";
import CaseModal from "../modals/CaseModal";
import { TrendingUp } from "lucide-react";

const cases = [
  {
    client: "Acme Enterprise",
    industry: "E-Commerce / Retail",
    metric: "+154%",
    metricLabel: "Conversion Increase",
    tagline: "Re-engineering a slow marketplace into a sub-100ms checkout flow.",
    results: [
      "Optimized Largest Contentful Paint (LCP) from 3.8s to 0.9s",
      "Created fluid, custom product filters utilizing Framer Motion",
      "Reorganized multi-step checkout flow into a single-pane glass module",
      "Lighthouse performance rating rose to solid 98/100",
    ],
    quote: "Sagar.design redesigned our entire front-end application. The speed improvement was immediate, and checkout dropoffs dropped to zero.",
    author: "Elena Rostova, Chief Product Officer",
  },
  {
    client: "Zenith Inc",
    industry: "Fintech / SaaS",
    metric: "-2.4s",
    metricLabel: "Load Time Reduction",
    tagline: "Establishing an elite design token system and component library.",
    results: [
      "Designed robust Figma design token library mapped directly to Tailwind",
      "Integrated secure financial transaction widgets in responsive layouts",
      "Built a sub-frame charting engine rendering 10k transactions in 2ms",
      "Decreased development cycles for native builders by 40%",
    ],
    quote: "Their clean code and folder structure made integration a breeze. We launched our fintech app two months ahead of schedule.",
    author: "Marcus Chen, VP of Engineering",
  },
  {
    client: "Aether AI",
    industry: "AI / Developer Tooling",
    metric: "99/100",
    metricLabel: "Lighthouse Speed Score",
    tagline: "Developing an interactive, WebGL-heavy landing and dashboard system.",
    results: [
      "Rendered complex 3D shader particles representing neural networks",
      "Configured Lenis smooth inertial scrolling for cinematic reading speed",
      "Automated modular meta tag configurations generating 100% SEO scores",
      "Secured custom CSS animations running fully at 120fps refresh rates",
    ],
    quote: "A masterclass in creative engineering. They designed a site that looks like a sci-fi interface but loads in the blink of an eye.",
    author: "Sarah Jenkins, Founder & CEO",
  },
];

export default function CaseStudies() {
  const [activeCase, setActiveCase] = useState<typeof cases[0] | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleOpenModal = (caseData: typeof cases[0]) => {
    setActiveCase(caseData);
    setModalOpen(true);
  };

  return (
    <section id="case-studies" className="py-24 relative overflow-hidden z-10 border-t border-neutral-200/50 dark:border-neutral-850/50 transition-colors">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <Fade direction="up" delay={0.1}>
            <div className="font-mono text-[9px] tracking-widest text-neutral-400 dark:text-neutral-500 uppercase mb-4">
              Impact
            </div>
          </Fade>
          <Fade direction="up" delay={0.2}>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-neutral-950 dark:text-white tracking-tight mb-6">
              Real outcomes, proven metrics.
            </h2>
          </Fade>
          <Fade direction="up" delay={0.3}>
            <p className="text-neutral-900 dark:text-white text-sm leading-relaxed max-w-lg">
              We design and build products focused on metrics. We optimize for conversion metrics, load speeds, and organic search indexing.
            </p>
          </Fade>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cases.map((item, idx) => (
            <div
              key={item.client}
              onClick={() => handleOpenModal(item)}
              className="cursor-pointer"
            >
              <GlassCard
                tiltActive
                className="h-full flex flex-col justify-between p-8 border border-neutral-200 bg-neutral-900/5 hover:border-neutral-950 dark:hover:border-white/20 transition-all duration-300 relative group"
              >
                <div>
                  {/* Metric Circle */}
                  <div className="relative w-28 h-28 rounded-full border border-neutral-200 dark:border-neutral-800 bg-neutral-900/5 flex flex-col items-center justify-center mb-6 shadow-inner mx-auto group-hover:scale-[1.02] transition-transform duration-300">
                    <span className="text-xl font-bold font-heading text-neutral-900 dark:text-white tracking-tighter">
                      {item.metric}
                    </span>
                    <span className="text-[7.5px] uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mt-1 text-center px-2 font-mono">
                      {item.metricLabel}
                    </span>
                  </div>

                  <div className="font-mono text-[9px] tracking-widest text-neutral-900 dark:text-white uppercase mb-2">
                    {item.client} &bull; {item.industry}
                  </div>
                  <h3 className="text-base font-bold font-heading text-neutral-900 dark:text-white mb-4 line-clamp-2 transition-colors duration-300">
                    {item.tagline}
                  </h3>
                </div>

                <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between text-xs font-bold text-neutral-900 dark:text-white group-hover:text-neutral-500 dark:group-hover:text-neutral-400 transition-colors mt-6">
                  <span className="uppercase tracking-wider text-[10px] font-mono">Explore Results</span>
                  <TrendingUp size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>

      {/* Case Details Lightbox */}
      <CaseModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        caseData={activeCase}
      />
    </section>
  );
}
