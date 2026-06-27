"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [phase, setPhase] = useState<"dot" | "logo" | "fade" | "complete">("dot");
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("sagar-design-theme") as "light" | "dark";
    setTheme(savedTheme || "light");

    document.body.style.overflow = "hidden";

    // Sequence timeouts
    const dotTimer = setTimeout(() => setPhase("logo"), 1000); // 1s dot expansion
    const logoTimer = setTimeout(() => setPhase("fade"), 2500); // 1.5s logo display
    const completeTimer = setTimeout(() => {
      setPhase("complete");
      document.body.style.overflow = "";
      onComplete();
    }, 3200); // fade out and complete

    return () => {
      clearTimeout(dotTimer);
      clearTimeout(logoTimer);
      clearTimeout(completeTimer);
      document.body.style.overflow = "";
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== "complete" && (
        <motion.div
          className={`fixed inset-0 z-[9999] flex items-center justify-center select-none transition-colors duration-300 ${
            theme === "dark" ? "bg-[#222428]" : "bg-[#F8FAFC]"
          }`}
          exit={{
            opacity: 0,
            scale: 1.05,
            transition: { ease: [0.76, 0, 0.24, 1], duration: 0.8 },
          }}
        >
          {phase === "dot" && (
            <motion.div
              className={`w-1.5 h-1.5 rounded-full ${
                theme === "dark" ? "bg-white" : "bg-black"
              }`}
              initial={{ scale: 1 }}
              animate={{ scale: [1, 250] }}
              transition={{ duration: 1.0, ease: [0.76, 0, 0.24, 1] }}
            />
          )}

          {phase === "logo" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center"
            >
              <svg
                viewBox="0 0 100 100"
                className={`w-24 h-24 fill-none mb-6 ${
                  theme === "dark" ? "stroke-white" : "stroke-neutral-900"
                }`}
              >
                <motion.path
                  d="M70 25 C60 10, 40 10, 30 20 C20 30, 20 45, 35 50 L65 55 C80 60, 80 75, 70 85 C60 95, 40 95, 30 80"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2, ease: "easeInOut" }}
                />
                <motion.path
                  d="M35 15 L35 85 C55 85, 75 80, 75 50 C75 20, 55 15, 35 15 Z"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2, ease: "easeInOut", delay: 0.15 }}
                />
              </svg>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 0.6, y: 0 }}
                className={`font-mono text-[9px] tracking-[0.3em] uppercase ${
                  theme === "dark" ? "text-white" : "text-neutral-900"
                }`}
              >
                Sagar.design
              </motion.div>
            </motion.div>
          )}

          {phase === "fade" && (
            <motion.div
              initial={{ opacity: 1, scale: 1 }}
              animate={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              <svg
                viewBox="0 0 100 100"
                className={`w-24 h-24 fill-none mb-6 ${
                  theme === "dark" ? "stroke-white" : "stroke-neutral-900"
                }`}
              >
                <path
                  d="M70 25 C60 10, 40 10, 30 20 C20 30, 20 45, 35 50 L65 55 C80 60, 80 75, 70 85 C60 95, 40 95, 30 80"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeDasharray="1"
                  strokeDashoffset="0"
                />
                <path
                  d="M35 15 L35 85 C55 85, 75 80, 75 50 C75 20, 55 15, 35 15 Z"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeDasharray="1"
                  strokeDashoffset="0"
                />
              </svg>
              <div
                className={`font-mono text-[9px] tracking-[0.3em] uppercase ${
                  theme === "dark" ? "text-white/60" : "text-neutral-500"
                }`}
              >
                Sagar.design
              </div>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
