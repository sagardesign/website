"use client";

import { useState } from "react";
import Fade from "../animations/Fade";
import GlassCard from "../cards/GlassCard";
import TextField from "../inputs/TextField";
import MagneticCta from "../buttons/MagneticCta";
import { Mail, Clock, MapPin, Send } from "lucide-react";

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", budget: "scale", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormState({ name: "", email: "", budget: "scale", message: "" });
    }, 3000);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden z-10 border-t border-neutral-200/50 dark:border-neutral-850/50 transition-colors">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Info Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <Fade direction="up" delay={0.1}>
                <div className="font-mono text-[9px] tracking-widest text-neutral-400 dark:text-neutral-500 uppercase mb-4">
                  Connect
                </div>
              </Fade>
              <Fade direction="up" delay={0.2}>
                <h2 className="text-3xl sm:text-4xl font-bold font-heading text-neutral-950 dark:text-white tracking-tight mb-6">
                  Start a conversation.
                </h2>
              </Fade>
              <Fade direction="up" delay={0.3}>
                <p className="text-neutral-500 dark:text-neutral-400 text-xs sm:text-sm leading-relaxed mb-12 max-w-sm">
                  Collaborate with our studio to design and engineer pixel-perfect, high-performance web products.
                </p>
              </Fade>
            </div>

            {/* Studio Info Details */}
            <div className="flex flex-col gap-6">
              <Fade direction="up" delay={0.4}>
                <div className="flex items-center gap-4">
                  <div className="w-9 h-9 rounded-lg bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-neutral-500">
                    <Mail size={16} />
                  </div>
                  <div>
                    <div className="text-[8px] font-mono tracking-widest text-neutral-900 dark:text-white uppercase font-bold">Email</div>
                    <a href="mailto:hello@sagar.design" className="text-xs sm:text-sm font-bold text-neutral-900 dark:text-white hover:text-neutral-500 transition-colors">
                      hello@sagar.design
                    </a>
                  </div>
                </div>
              </Fade>

              <Fade direction="up" delay={0.5}>
                <div className="flex items-center gap-4">
                  <div className="w-9 h-9 rounded-lg bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-neutral-500">
                    <Clock size={16} />
                  </div>
                  <div>
                    <div className="text-[8px] font-mono tracking-widest text-neutral-900 dark:text-white uppercase font-bold">Studio Hours</div>
                    <div className="text-xs sm:text-sm font-bold text-neutral-900 dark:text-white">
                      Mon &mdash; Fri, 09:00 &mdash; 18:00 EST
                    </div>
                  </div>
                </div>
              </Fade>

              <Fade direction="up" delay={0.6}>
                <div className="flex items-center gap-4">
                  <div className="w-9 h-9 rounded-lg bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-neutral-500">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <div className="text-[8px] font-mono tracking-widest text-neutral-900 dark:text-white uppercase font-bold">Coordinates</div>
                    <div className="text-xs sm:text-sm font-bold text-neutral-900 dark:text-white">
                      40.7128&deg; N, 74.0060&deg; W
                    </div>
                  </div>
                </div>
              </Fade>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <GlassCard
              tiltActive={false}
              className="h-full p-8 border border-neutral-200/50 dark:border-neutral-800/40 bg-neutral-100/10 dark:bg-neutral-900/10 relative"
            >
              {isSubmitted && (
                <div className="absolute inset-0 bg-white dark:bg-[#171717] rounded-2xl flex flex-col items-center justify-center text-center p-6 z-20 transition-all duration-300">
                  <div className="w-12 h-12 rounded-full bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-750 flex items-center justify-center text-neutral-600 dark:text-neutral-400 mb-4">
                    <Send size={18} />
                  </div>
                  <h3 className="text-base font-bold font-heading text-neutral-900 dark:text-white mb-2">Proposal Transmitted</h3>
                  <p className="text-neutral-500 dark:text-neutral-400 text-xs max-w-xs leading-relaxed">
                    Thank you. We will review your project details and respond within 12 hours.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <TextField
                  label="Your Name"
                  id="name"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="Sagar"
                />

                <TextField
                  label="Your Email"
                  id="email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="hello@example.com"
                />

                {/* Project scale options */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-neutral-400 dark:text-neutral-500 uppercase mb-1">
                    Project Scale
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {["launch", "scale", "enterprise"].map((tier) => (
                      <button
                        key={tier}
                        type="button"
                        onClick={() => setFormState({ ...formState, budget: tier })}
                        className={`py-3.5 rounded-xl font-mono text-[9px] uppercase border font-bold tracking-wider transition-all duration-300 ${
                          formState.budget === tier
                            ? "bg-black border-black text-white dark:bg-white dark:border-white dark:text-black shadow-sm"
                            : "bg-transparent border-black/20 text-black/60 dark:border-white/20 dark:text-white/60 hover:border-black dark:hover:border-white"
                        }`}
                      >
                        {tier}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="font-mono text-[9px] tracking-widest text-neutral-400 dark:text-neutral-500 uppercase">
                    Details
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Briefly describe your goals..."
                    className="w-full px-4 py-3 rounded-xl bg-transparent border border-neutral-300 dark:border-neutral-800 focus:border-neutral-900 dark:focus:border-white outline-none text-neutral-900 dark:text-white text-sm resize-none transition-all duration-300 shadow-inner"
                  />
                </div>

                <div className="mt-4 self-end">
                  <MagneticCta onClick={() => {}} className="cursor-pointer">
                    Transmit Details
                  </MagneticCta>
                </div>
              </form>
            </GlassCard>
          </div>

        </div>
      </div>
    </section>
  );
}
