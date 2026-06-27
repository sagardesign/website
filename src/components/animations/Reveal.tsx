"use client";

import { motion } from "framer-motion";
import React from "react";

interface RevealProps {
  children: React.ReactNode;
  duration?: number;
  delay?: number;
  direction?: "up" | "down";
  triggerOnce?: boolean;
}

export default function Reveal({
  children,
  duration = 0.8,
  delay = 0,
  direction = "up",
  triggerOnce = true,
}: RevealProps) {
  const getInitialY = () => (direction === "up" ? "100%" : "-100%");

  return (
    <div className="relative overflow-hidden w-full">
      <motion.div
        initial={{ y: getInitialY() }}
        whileInView={{ y: 0 }}
        viewport={{ once: triggerOnce, margin: "-100px" }}
        transition={{
          duration,
          delay,
          ease: [0.76, 0, 0.24, 1], // Industrial bezier
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
