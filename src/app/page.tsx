"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Core Background & UI Accessories
import { ThemeProvider } from "@/components/layout/Theme";
import Background from "@/components/layout/Background";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Cursor from "@/components/layout/Cursor";
import Loader from "@/components/layout/Loader";

// Sections
import Hero from "@/components/sections/Hero";
import TrustedBy from "@/components/sections/TrustedBy";
import Projects from "@/components/sections/Projects";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import CaseStudies from "@/components/sections/CaseStudies";
import TechStack from "@/components/sections/TechStack";
import Testimonials from "@/components/sections/Testimonials";
import Pricing from "@/components/sections/Pricing";
import FAQ from "@/components/sections/FAQ";
import BlogPreview from "@/components/sections/BlogPreview";
import CTA from "@/components/sections/CTA";
import Contact from "@/components/sections/Contact";

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <ThemeProvider>
      {/* Background visual layers */}
      <Background />

      {/* Monogram screen loader */}
      <Loader onComplete={() => setIsLoaded(true)} />

      {/* Primary content revealed once loading completes */}
      <AnimatePresence>
        {isLoaded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 w-full"
          >
            <Cursor />
            <Navbar />
            <main className="w-full">
              <Hero />
              <TrustedBy />
              <Projects />
              <Services />
              <Process />
              <CaseStudies />
              <TechStack />
              <Testimonials />
              <Pricing />
              <FAQ />
              <BlogPreview />
              <CTA />
              <Contact />
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </ThemeProvider>
  );
}
