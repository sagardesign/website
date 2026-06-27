"use client";

import Fade from "../animations/Fade";
import { ArrowRight, BookOpen } from "lucide-react";
import MagneticButton from "../layout/MagneticButton";

const articles = [
  {
    date: "June 15, 2026",
    category: "CREATIVE ENGINEERING",
    title: "Optimizing React Three Fiber for 120 FPS Mobile Web Experiences",
    readTime: "6 min read",
    link: "#",
  },
  {
    date: "May 28, 2026",
    category: "DESIGN SYSTEMS",
    title: "Constructing Rigid Design Token Frameworks Mapped directly to Tailwind v4",
    readTime: "8 min read",
    link: "#",
  },
  {
    date: "April 12, 2026",
    category: "USER EXPERIENCE",
    title: "Why Inertial Smooth Scrolling is the Key to Luxury Brand Digital Storytelling",
    readTime: "5 min read",
    link: "#",
  },
];

export default function BlogPreview() {
  return (
    <section id="blog" className="py-24 relative overflow-hidden z-10 border-t border-neutral-200/50 dark:border-neutral-850/50 transition-colors">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-xl">
            <Fade direction="up" delay={0.1}>
              <div className="font-mono text-[9px] tracking-widest text-neutral-400 dark:text-neutral-500 uppercase mb-4">
                Journal
              </div>
            </Fade>
            <Fade direction="up" delay={0.2}>
              <h2 className="text-3xl sm:text-4xl font-bold font-heading text-neutral-950 dark:text-white tracking-tight">
                Aesthetic theories, <br />
                <span className="text-neutral-400 dark:text-neutral-500 font-normal">engineering reviews.</span>
              </h2>
            </Fade>
          </div>
          <Fade direction="up" delay={0.3}>
            <p className="text-neutral-500 dark:text-neutral-400 max-w-sm mt-4 md:mt-0 leading-relaxed text-xs sm:text-sm">
              We document our findings in Creative Coding, shader optimizations, and layout metrics.
            </p>
          </Fade>
        </div>

        {/* List of Articles */}
        <div className="flex flex-col border-t border-neutral-200 dark:border-neutral-800">
          {articles.map((article, idx) => (
            <Fade key={article.title} direction="up" delay={0.1 + idx * 0.1}>
              <a
                href={article.link}
                className="group py-8 border-b border-neutral-200 dark:border-neutral-800 flex flex-col md:flex-row md:items-center justify-between gap-6 relative transition-all duration-300 hover:px-4 hover:bg-neutral-100/10 dark:hover:bg-neutral-800/10"
              >
                <div className="flex-1">
                  {/* Meta details */}
                  <div className="flex items-center gap-3 font-mono text-[9px] tracking-wider uppercase text-neutral-400 dark:text-neutral-500 mb-3">
                    <span>{article.date}</span>
                    <span className="w-1 h-1 rounded-full bg-neutral-350 dark:bg-neutral-700" />
                    <span className="font-semibold text-neutral-800 dark:text-white">{article.category}</span>
                  </div>
                  {/* Heading */}
                  <h3 className="text-lg font-bold font-heading text-neutral-950 dark:text-white group-hover:text-neutral-900 dark:group-hover:text-white transition-colors">
                    {article.title}
                  </h3>
                </div>

                {/* Read Time & Link Arrow */}
                <div className="flex items-center gap-6 self-start md:self-auto">
                  <span className="font-mono text-xs text-neutral-400 dark:text-neutral-500">{article.readTime}</span>
                  <span className="w-9 h-9 rounded-full border border-neutral-200 dark:border-neutral-800 bg-transparent flex items-center justify-center text-neutral-900 dark:text-white transition-all duration-300 group-hover:border-neutral-950 dark:group-hover:border-white">
                    <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </a>
            </Fade>
          ))}
        </div>

        {/* View All CTA */}
        <div className="mt-12 text-center">
          <MagneticButton>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-neutral-300 dark:border-neutral-700 text-xs font-bold uppercase tracking-wider text-neutral-900 dark:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800/40 transition-colors"
            >
              <BookOpen size={13} className="text-neutral-400" />
              View Entire Journal
            </a>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
