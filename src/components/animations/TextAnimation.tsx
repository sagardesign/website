"use client";

import { motion, Variants } from "framer-motion";
import React from "react";

interface TextAnimationProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}

export default function TextAnimation({
  text,
  className = "",
  delay = 0,
  stagger = 0.03,
}: TextAnimationProps) {
  const words = text.split(" ");

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const wordVariants: Variants = {
    hidden: { y: "105%", transition: { ease: [0.76, 0, 0.24, 1], duration: 0.4 } },
    visible: {
      y: 0,
      transition: { ease: [0.16, 1, 0.3, 1], duration: 0.8 },
    },
  };


  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className={`flex flex-wrap ${className}`}
    >
      {words.map((word, index) => (
        <span key={index} className="relative overflow-hidden mr-[0.25em] pr-[0.12em] pb-2 pt-1 inline-block">
          <motion.span variants={wordVariants} className="inline-block">
            {word === "" ? "\u00A0" : word}
          </motion.span>
        </span>
      ))}
    </motion.div>
  );
}
