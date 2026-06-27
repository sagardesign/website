"use client";

import { useEffect, useState } from "react";

export default function Footer() {
  const [timeStr, setTimeStr] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "America/New_York",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      const formatter = new Intl.DateTimeFormat("en-US", options);
      setTimeStr(formatter.format(new Date()));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="py-16 relative overflow-hidden z-10 border-t border-neutral-200/50 dark:border-neutral-800/50 bg-[#F5F5F5] dark:bg-[#171717] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">

        {/* Top footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

          {/* Col 1: Brand */}
          <div className="md:col-span-2">
            <a href="#" className="text-xl font-heading font-extrabold text-neutral-900 dark:text-white tracking-tight flex items-center gap-0.5 mb-6">
              <span>Sagar</span>
              <span className="text-neutral-400 dark:text-neutral-500">.design</span>
            </a>
            <p className="text-neutral-500 dark:text-neutral-400 text-sm max-w-sm leading-relaxed mb-6 font-sans">
              Designing digital architectures that wow, engineering web components that perform. We build high-fidelity code bases for industry scaling.
            </p>
          </div>

          {/* Col 2: Navigation links */}
          <div>
            <h4 className="font-mono text-[9px] tracking-widest text-neutral-400 dark:text-neutral-500 uppercase mb-4">Navigation</h4>
            <ul className="flex flex-col gap-2.5">
              {[
                { name: "Featured Projects", href: "#projects" },
                { name: "Studio Services", href: "#services" },
                { name: "Development Flow", href: "#process" },
                { name: "Impact Metrics", href: "#case-studies" },
                { name: "Pricing Options", href: "#pricing" },
                { name: "Journal Logs", href: "#blog" },
              ].map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-xs font-semibold text-neutral-600 hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Social connections */}
          <div>
            <h4 className="font-mono text-[9px] tracking-widest text-neutral-400 dark:text-neutral-500 uppercase mb-4">Connect</h4>
            <ul className="flex flex-col gap-2.5">
              {[
                { name: "Instagram", href: "https://instagram.com/_sagar.design" },
                { name: "GitHub Repository", href: "https://github.com/sagardesign" },
                { name: "Twitter / X Profile", href: "https://twitter.com" },
                { name: "LinkedIn Network", href: "https://linkedin.com" },
                { name: "Dribbble Portfolio", href: "https://dribbble.com" },

              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-semibold text-neutral-600 hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-neutral-200/50 dark:border-neutral-800/50 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-xs text-neutral-400 dark:text-neutral-500 text-center md:text-center">
            &copy; {new Date().getFullYear()} Sagar.design. All rights reserved. Less, but unforgettable.
          </div>


        </div>

      </div>
    </footer>
  );
}
