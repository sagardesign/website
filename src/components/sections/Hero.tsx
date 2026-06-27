"use client";

import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Suspense, useEffect, useState } from "react";
import Globe from "../three/Globe";
import MagneticCta from "../buttons/MagneticCta";
import TextAnimation from "../animations/TextAnimation";
import Fade from "../animations/Fade";

export default function Hero() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-16 overflow-hidden z-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Typographic Column */}
        <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left order-2 lg:order-1">
          {/* Badge */}
          <Fade direction="up" delay={0.1}>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-neutral-350 dark:border-neutral-800 bg-neutral-200/20 dark:bg-neutral-800/10 text-[9px] font-mono tracking-widest text-neutral-500 dark:text-neutral-400 mx-auto lg:mx-0 w-fit mb-8 uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 dark:bg-white animate-pulse" />
              Creative Studio
            </div>
          </Fade>

          {/* Huge Minimalist Typography */}
          <h1 className="text-neutral-950 dark:text-white font-heading text-huge tracking-tighter leading-[0.95] mb-8 select-none">
            <TextAnimation text="Designing Digital" delay={0.2} stagger={0.05} />
            <TextAnimation text="Experiences." className="text-orange-600 dark:text-orange-400" delay={0.4} stagger={0.05} />
            <TextAnimation text="Engineering Products." delay={0.6} stagger={0.05} />
          </h1>

          {/* Minimal Narrative */}
          <Fade direction="up" delay={0.8} distance={20}>
            <p className="text-sm sm:text-base text-neutral-900 dark:text-white max-w-lg mb-10 leading-relaxed mx-auto lg:mx-0 font-sans">
              We design premium digital interfaces and engineer optimized, sub-100ms web products. Less clutter, unforgettable impact.
            </p>
          </Fade>

          {/* CTAs */}
          <Fade direction="up" delay={0.9} distance={20}>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <MagneticCta href="#projects">
                Explore Work
              </MagneticCta>
              <MagneticCta href="#contact" variant="secondary">
                Let's Talk
              </MagneticCta>
            </div>
          </Fade>
        </div>

        {/* Right Column: Single Rotating Object Canvas */}
        <div className="lg:col-span-5 flex items-center justify-center order-1 lg:order-2">
          <div className="w-full aspect-square max-w-[400px] relative flex items-center justify-center">
            {isClient ? (
              <Canvas
                camera={{ position: [0, 0, 4.2], fov: 60 }}
                gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
                className="w-full h-full cursor-grab active:cursor-grabbing"
              >
                <Suspense fallback={null}>
                  <Globe />
                  <OrbitControls enableZoom={false} enablePan={false} />
                </Suspense>
              </Canvas>
            ) : (
              <div className="w-48 h-48 rounded-full border border-dashed border-neutral-350 dark:border-neutral-800 animate-spin" />
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
