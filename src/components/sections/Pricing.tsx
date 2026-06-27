"use client";

import Fade from "../animations/Fade";
import GlassCard from "../cards/GlassCard";
import MagneticCta from "../buttons/MagneticCta";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Launch",
    price: "₹10,000",
    description: "Perfect for startups needing a high-impact, premium single-page product experience.",
    features: [
      "Custom UI/UX Art Direction",
      "Interactive Single Page App",
      "Custom 3D Rotating Object (R3F)",
      "Standard Framer Motion Animations",
      "Lighthouse Score > 95 Guaranteed",
      "1-Week Turnaround",
    ],
    cta: "Start Launch Plan",
    popular: false,
  },
  {
    name: "Scale",
    price: "₹15,500",
    description: "Designed for growing teams seeking an exhaustive, multi-page brand platform.",
    features: [
      "Everything in Launch plus:",
      "Up to 5 Responsive Page Layouts",
      "Bento Grid Service Grid Modules",
      "GSAP Scroll-Triggered Timelines",
      "Interactive Form & CMS Integration",
      "Dedicated Slack Support Channel",
      "3-Week Turnaround",
    ],
    cta: "Start Scale Plan",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For elite companies requesting custom shaders, backend integrations, or heavy database systems.",
    features: [
      "Everything in Scale plus:",
      "High-poly Custom Shader Geometries",
      "Lenis Smooth Scroll Integrations",
      "Full Stack Node/PostgreSQL Database",
      "Custom Dashboard & Portal Architecture",
      "SEO Audit & Keyword Strategies",
      "Continuous Retainer Support",
    ],
    cta: "Get Custom Quote",
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 relative overflow-hidden z-10 border-t border-neutral-200/50 dark:border-neutral-850/50 transition-colors">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="max-w-2xl mb-16 text-center mx-auto">
          <Fade direction="up" delay={0.1}>
            <div className="font-mono text-[9px] tracking-widest text-neutral-400 dark:text-neutral-500 uppercase mb-4">
              Pricing
            </div>
          </Fade>
          <Fade direction="up" delay={0.2}>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-neutral-950 dark:text-white tracking-tight mb-6">
              Transparent investments.
            </h2>
          </Fade>
          <Fade direction="up" delay={0.3}>
            <p className="text-neutral-900 dark:text-white text-sm leading-relaxed max-w-lg mx-auto">
              We work on fixed project scopes to ensure alignment on final project goals.
            </p>
          </Fade>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => (
            <Fade key={plan.name} direction="up" delay={0.1 + idx * 0.08} className="flex h-full">
              <GlassCard
                tiltActive={!plan.popular}
                className={`w-full flex flex-col justify-between p-8 relative border transition-all duration-300 ${plan.popular
                  ? "border-neutral-950 dark:border-white shadow-md bg-neutral-900/10 dark:bg-neutral-900/10"
                  : "border-neutral-200 bg-neutral-900/5"
                  }`}
              >
                {plan.popular && (
                  <span className="absolute top-4 right-4 bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 font-mono text-[8px] font-bold tracking-widest px-2.5 py-0.5 rounded uppercase">
                    Popular
                  </span>
                )}

                <div>
                  <div className="font-mono text-[9px] tracking-widest text-neutral-900 dark:text-white uppercase mb-2">
                    {plan.name}
                  </div>
                  <div className="flex items-baseline gap-1.5 mb-4">
                    <span className="text-3xl sm:text-4xl font-extrabold font-heading text-neutral-950 dark:text-white tracking-tight">
                      {plan.price}
                    </span>
                    {plan.price !== "Custom" && (
                      <span className="text-neutral-400 dark:text-neutral-500 font-mono text-[10px]">/ project</span>
                    )}
                  </div>
                  <p className="text-neutral-500 dark:text-neutral-400 text-xs leading-relaxed mb-8">
                    {plan.description}
                  </p>

                  <ul className="flex flex-col gap-3 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="text-xs text-neutral-700 dark:text-neutral-300 flex items-start gap-2.5">
                        <span className="mt-0.5 w-4 h-4 rounded-full bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-750 flex items-center justify-center flex-shrink-0">
                          <Check size={8} className="text-neutral-600 dark:text-neutral-400" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-neutral-200 dark:border-neutral-800 mt-auto">
                  <MagneticCta
                    href="#contact"
                    className="w-full justify-center"
                    variant={plan.popular ? "primary" : "secondary"}
                  >
                    {plan.cta}
                  </MagneticCta>
                </div>
              </GlassCard>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  );
}
