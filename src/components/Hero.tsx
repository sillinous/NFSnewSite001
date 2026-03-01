import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 bg-[#030303]">
        <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-[600px] h-[600px] bg-teal-500/5 rounded-full blur-[120px] animate-pulse delay-1000" />
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,1) 1px, transparent 0)',
            backgroundSize: '48px 48px'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#030303]/50 to-[#030303]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.span 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="inline-block px-5 py-2 mb-8 rounded-full bg-emerald-500/[0.08] border border-emerald-500/20 text-emerald-400 text-xs font-mono tracking-[0.2em] uppercase backdrop-blur-sm"
          >
            Decatur, Illinois • 40,000 Sq. Ft. Facility
          </motion.span>
          
          <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-bold tracking-tighter leading-[0.85] mb-8 text-gradient">
            YOUR <span className="italic font-serif text-emerald-400 font-medium">PARTNER</span><br />
            FOR <span className="text-gradient-accent">INNOVATION</span>
          </h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="max-w-3xl mx-auto text-lg md:text-2xl text-white/50 mb-12 leading-relaxed font-light"
          >
            National Foodworks Services is not just another co-manufacturing facility. We embrace the entrepreneurial spirit of our clients and are perfectly positioned to help scale your business to the next level.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <a 
              href="#capabilities"
              className="w-full sm:w-auto bg-white text-black px-10 py-5 rounded-full font-bold flex items-center justify-center gap-3 hover:bg-emerald-400 transition-all group shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(16,185,129,0.3)]"
            >
              Explore Capabilities
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#equipment-inventory"
              className="w-full sm:w-auto glass-panel hover:bg-white/[0.05] px-10 py-5 rounded-full font-bold transition-all text-center text-white/80 hover:text-white"
            >
              View Equipment Inventory
            </a>
          </motion.div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/30 flex flex-col items-center gap-3"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] font-mono">Scroll to explore</span>
        <ChevronDown className="w-5 h-5 animate-bounce opacity-50" />
      </motion.div>
    </section>
  );
};
