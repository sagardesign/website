"use client";

import { motion } from "framer-motion";
import React from "react";

interface ScaleProps {
  children: React.ReactNode;
  duration?: number;
  delay?: number;
  initialScale?: number;
  triggerOnce?: boolean;
}

export default function Scale({
  children,
  duration = 0.7,
  delay = 0,
  initialScale = 0.95,
  triggerOnce = true,
}: ScaleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: initialScale }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: triggerOnce, margin: "-50px" }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
