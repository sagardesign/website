"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Check, TrendingUp, Sparkles, MessageSquare } from "lucide-react";
import MagneticButton from "../layout/MagneticButton";

interface CaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  caseData: {
    client: string;
    industry: string;
    metric: string;
    metricLabel: string;
    tagline: string;
    results: string[];
    quote: string;
    author: string;
  } | null;
}

export default function CaseModal({ isOpen, onClose, caseData }: CaseModalProps) {
  if (!caseData) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/80 backdrop-blur-md">
          {/* Overlay click exit */}
          <div className="absolute inset-0" onClick={onClose} />
          
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="subtle-glass max-w-2xl w-full bg-white dark:bg-[#171717] rounded-2xl p-6 sm:p-8 relative border border-neutral-200 dark:border-neutral-800 shadow-2xl max-h-[90vh] overflow-y-auto z-10"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-neutral-100 dark:bg-neutral-850 hover:bg-neutral-200 dark:hover:bg-neutral-800 text-neutral-500 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <X size={16} />
            </button>

            {/* Modal Content */}
            <div className="mb-6">
              <span className="font-mono text-[9px] tracking-widest text-neutral-400 dark:text-neutral-500 uppercase">
                {caseData.industry} Case Study
              </span>
              <h3 className="text-xl sm:text-2xl font-bold font-heading text-neutral-900 dark:text-white mt-1">
                {caseData.client}
              </h3>
              <p className="text-neutral-500 dark:text-neutral-400 text-xs sm:text-sm mt-3 leading-relaxed">
                {caseData.tagline}
              </p>
            </div>

            {/* Metric Card */}
            <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 mb-6 flex items-center gap-4">
              <TrendingUp className="text-neutral-500 dark:text-neutral-400" size={20} />
              <div>
                <div className="text-[10px] font-mono tracking-wider text-neutral-400 dark:text-neutral-500 uppercase">Impact Metric achieved:</div>
                <div className="text-base font-bold font-heading text-neutral-900 dark:text-white">{caseData.metric} {caseData.metricLabel}</div>
              </div>
            </div>

            {/* Bullet Results */}
            <div className="mb-6">
              <h4 className="font-mono text-[9px] tracking-widest text-neutral-400 dark:text-neutral-500 uppercase mb-4 flex items-center gap-1.5">
                <Sparkles size={10} className="text-neutral-400" />
                Engineering Milestones
              </h4>
              <ul className="flex flex-col gap-2.5">
                {caseData.results.map((res) => (
                  <li key={res} className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 flex items-start gap-2.5">
                    <span className="mt-1 flex-shrink-0 w-4 h-4 rounded-full bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 flex items-center justify-center">
                      <Check size={9} className="text-neutral-600 dark:text-neutral-300" />
                    </span>
                    {res}
                  </li>
                ))}
              </ul>
            </div>

            {/* Client Quote */}
            <div className="pt-6 border-t border-neutral-200 dark:border-neutral-850">
              <h4 className="font-mono text-[9px] tracking-widest text-neutral-400 dark:text-neutral-500 uppercase mb-3 flex items-center gap-1.5">
                <MessageSquare size={10} className="text-neutral-400" />
                Client Testimony
              </h4>
              <blockquote className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 italic leading-relaxed pl-4 border-l-2 border-neutral-350 dark:border-neutral-700 mb-3">
                "{caseData.quote}"
              </blockquote>
              <div className="font-mono text-[9px] text-neutral-900 dark:text-white font-semibold">
                &mdash; {caseData.author}
              </div>
            </div>

            {/* CTA */}
            <div className="mt-8 flex justify-end">
              <MagneticButton>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 font-bold text-xs uppercase tracking-wider transition-all duration-300 border border-neutral-900 dark:border-white hover:bg-transparent hover:text-neutral-900 dark:hover:bg-transparent dark:hover:text-white"
                >
                  Close Window
                </button>
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
