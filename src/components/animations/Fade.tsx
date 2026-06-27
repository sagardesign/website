"use client";

import { motion } from "framer-motion";
import React from "react";

interface FadeProps {
  children: React.ReactNode;
  duration?: number;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  triggerOnce?: boolean;
  className?: string;
}

export default function Fade({
  children,
  duration = 0.6,
  delay = 0,
  direction = "none",
  distance = 30,
  triggerOnce = true,
  className = "",
}: FadeProps) {
  const getOffset = () => {
    switch (direction) {
      case "up":
        return { y: distance };
      case "down":
        return { y: -distance };
      case "left":
        return { x: distance };
      case "right":
        return { x: -distance };
      default:
        return {};
    }
  };

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        ...getOffset(),
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      viewport={{ once: triggerOnce, margin: "-100px" }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1], // Premium bezier
      }}
    >
      {children}
    </motion.div>
  );
}
