import React from 'react';
import { motion } from 'motion/react';

const steps = [
  {
    number: "01",
    title: "Consultation & R&D",
    description: "Referrals to food scientists for assistance with product formulation, shelf-life studies, and recipe optimization."
  },
  {
    number: "02",
    title: "Packaging & Design",
    description: "Referrals to packaging companies for assistance with film and merchandiser artwork and design."
  },
  {
    number: "03",
    title: "Pilot Day",
    description: "Line trials and test batches to ensure quality, equipment compatibility, and process flow."
  },
  {
    number: "04",
    title: "Full Production",
    description: "Production with no minimum order quantities required, backed by continual developmental support."
  }
];

export const Process = () => {
  return (
    <section id="process" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 tracking-tighter text-gradient">
            CONTINUUM OF <span className="italic font-serif text-emerald-400 font-medium">SERVICES</span>
          </h2>
          <p className="text-white/50 text-xl font-light max-w-2xl mx-auto leading-relaxed">
            Our innovative management and production teams work with startups, early-stage companies, mid-size companies, and enterprise-level clients through all phases of our process.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting Line (Desktop only) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent -translate-y-1/2 z-0" />

          {steps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="relative p-10 rounded-3xl glass-panel hover:border-emerald-500/30 transition-all duration-500 hover:bg-emerald-500/[0.02] z-10 group"
            >
              <div className="absolute -top-6 left-10 w-12 h-12 rounded-full bg-[#030303] border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-mono font-bold text-sm group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-black transition-all duration-500 shadow-[0_0_20px_rgba(16,185,129,0.1)]">
                {step.number}
              </div>
              <span className="text-8xl font-black text-white/[0.02] absolute top-4 right-4 leading-none select-none group-hover:text-emerald-500/[0.05] transition-colors duration-500">
                {step.number}
              </span>
              <h3 className="text-2xl font-bold mb-4 relative z-10 tracking-tight mt-4">{step.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed relative z-10 font-light">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
