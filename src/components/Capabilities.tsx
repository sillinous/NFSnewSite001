import React from 'react';
import { motion } from 'motion/react';
import { Package, FlaskConical, PenTool, Factory, CheckCircle2 } from 'lucide-react';

const capabilities = [
  {
    title: "Co-Manufacturing",
    description: "Specializing in bar production, we have a variety of mixing capabilities, along with a slab line and horizontal flow wrapper able to produce, wrap, and package a variety of ready-to-eat bars.",
    icon: Factory,
    features: ["Bar Production", "Mixing Capabilities", "Slab Line & Flow Wrapping"]
  },
  {
    title: "Development & Innovation",
    description: "When recipe or formulation help is needed, we have relationships with many outstanding food scientists and are happy to facilitate introductions.",
    icon: FlaskConical,
    features: ["Product Formulation", "Shelf-life Studies", "Food Scientist Referrals"]
  },
  {
    title: "Packaging & Design",
    description: "We provide referrals to packaging companies for assistance with film and merchandiser artwork and design to ensure your product stands out.",
    icon: PenTool,
    features: ["Film Artwork", "Merchandiser Design", "Packaging Referrals"]
  },
  {
    title: "Pilot & Production",
    description: "From Pilot Day line trials to full-scale production with no minimum order quantities required, we support your continual development.",
    icon: Package,
    features: ["Pilot Day / Line Trials", "No Minimum Order Quantities", "Continual Support"]
  }
];

export const Capabilities = () => {
  return (
    <section id="capabilities" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-3xl">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 tracking-tighter text-gradient">
              CORE <span className="italic font-serif text-emerald-400 font-medium">CAPABILITIES</span>
            </h2>
            <p className="text-white/50 text-xl font-light leading-relaxed">
              We offer a full continuum of services designed to support food brands 
              at every stage of their growth journey, from startups to enterprise-level clients.
            </p>
          </div>
          <div className="flex flex-col gap-2 text-xs font-mono text-emerald-400 uppercase tracking-widest text-right">
            <span>FSSC 22000 Certified</span>
            <span>FDA Regulated</span>
            <span>ISO Standards</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {capabilities.map((cap, idx) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="group p-8 rounded-3xl glass-panel hover:border-emerald-500/30 transition-all duration-500 hover:bg-emerald-500/[0.02] flex flex-col h-full"
            >
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-8 group-hover:bg-emerald-400 group-hover:text-black transition-colors duration-500 text-emerald-400">
                <cap.icon className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-4 tracking-tight">{cap.title}</h3>
              <p className="text-white/50 text-sm mb-8 leading-relaxed font-light flex-grow">
                {cap.description}
              </p>
              <ul className="space-y-3 mt-auto pt-6 border-t border-white/5">
                {cap.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-white/70 font-light">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
