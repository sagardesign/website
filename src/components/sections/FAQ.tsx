"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import Fade from "../animations/Fade";

const faqs = [
  {
    q: "How long does a typical project build take?",
    a: "Our Launch plan projects conclude within 1 week. Multi-page Scale builds take approximately 3 weeks from kickoff to deployment. Custom enterprise systems follow specific milestones aligned during scoping.",
  },
  {
    q: "Will custom WebGL and 3D scenes make my site laggy?",
    a: "No. We optimize all WebGL codebases. By utilizing single buffer geometries, custom fragment/vertex shaders compiled directly on the GPU, and lazy loading canvas scripts, we ensure the landing experience runs at solid 60/120 FPS.",
  },
  {
    q: "Do you integrate with Content Management Systems (CMS)?",
    a: "Yes. We integrate multi-page platforms with headless CMS options (like Contentful, Sanity, or Strapi) so your team can edit blog posts, project listings, and layouts easily.",
  },
  {
    q: "What is your styling and component philosophy?",
    a: "We follow a 'less, but unforgettable' guidelines structure. We construct strict typography frameworks using tailwind v4, customize styling using clean CSS variable themes, and focus animations purely on user guidance.",
  },
];

function FAQItem({ q, a, idx }: { q: string; a: string; idx: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-neutral-200 dark:border-neutral-800 py-6">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-left focus:outline-none"
      >
        <span className="text-sm sm:text-base font-bold text-neutral-900 dark:text-white uppercase tracking-wider font-heading">
          {q}
        </span>
        <span className="text-neutral-400 dark:text-neutral-500 ml-4 flex-shrink-0">
          {isOpen ? <Minus size={16} /> : <Plus size={16} />}
        </span>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="text-xs sm:text-sm text-neutral-900 dark:text-white mt-4 leading-relaxed max-w-2xl font-sans">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="py-24 relative overflow-hidden z-10 border-t border-neutral-200/50 dark:border-neutral-850/50 transition-colors">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Header */}
        <div className="max-w-2xl mb-16 text-center mx-auto">
          <Fade direction="up" delay={0.1}>
            <div className="font-mono text-[9px] tracking-widest text-neutral-400 dark:text-neutral-500 uppercase mb-4">
              Questions
            </div>
          </Fade>
          <Fade direction="up" delay={0.2}>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-neutral-950 dark:text-white tracking-tight mb-6">
              Frequently Asked Questions
            </h2>
          </Fade>
        </div>

        {/* Accordions */}
        <div className="flex flex-col border-t border-neutral-200 dark:border-neutral-800">
          {faqs.map((faq, idx) => (
            <Fade key={faq.q} direction="up" delay={0.1 + idx * 0.05}>
              <FAQItem q={faq.q} a={faq.a} idx={idx} />
            </Fade>
          ))}
        </div>

      </div>
    </section>
  );
}
