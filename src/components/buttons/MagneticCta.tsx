"use client";

import React from "react";
import MagneticButton from "../layout/MagneticButton";
import { cn } from "@/utils/cn";

interface MagneticCtaProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "secondary";
}

export default function MagneticCta({
  children,
  href,
  onClick,
  className = "",
  variant = "primary",
}: MagneticCtaProps) {
  const contentClass = cn(
    "px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 inline-flex items-center gap-2",
    variant === "primary"
      ? "bg-white text-black border border-black dark:border-white hover:bg-black hover:text-white dark:hover:bg-transparent dark:hover:text-white"
      : "bg-transparent text-black border border-black dark:text-white dark:border-white hover:bg-black/5 dark:hover:bg-white/10",
    className
  );

  const renderButton = () => {
    if (href) {
      return (
        <a href={href} className={contentClass}>
          {children}
        </a>
      );
    }
    return (
      <button onClick={onClick} className={contentClass}>
        {children}
      </button>
    );
  };

  return <MagneticButton>{renderButton()}</MagneticButton>;
}
