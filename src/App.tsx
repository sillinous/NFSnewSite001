import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Capabilities } from './components/Capabilities';
import { EquipmentInventory } from './components/EquipmentInventory';
import { FacilityStats } from './components/FacilityStats';
import { Process } from './components/Process';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <AnimatePresence>
      <div className="min-h-screen bg-[#030303] text-white selection:bg-emerald-500 selection:text-black font-sans">
        <Navbar />
        
        <main>
          <Hero />
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <Capabilities />
            <FacilityStats />
            <EquipmentInventory />
            <Process />
            <FAQ />
            
            {/* CTA Section */}
            <section className="py-32 relative overflow-hidden">
              <div className="absolute inset-0 bg-emerald-500/[0.02]" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none" />
              
              <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter text-gradient">
                  READY TO <span className="italic font-serif text-emerald-400 font-medium">SCALE</span> YOUR BRAND?
                </h2>
                <p className="text-xl md:text-2xl text-white/50 mb-12 font-light leading-relaxed max-w-3xl mx-auto">
                  Whether you're a startup or an established brand, our facility and 
                  team are ready to help you reach the next level.
                </p>
                <a 
                  href="#contact"
                  className="inline-flex items-center justify-center bg-emerald-500 text-black px-12 py-5 rounded-full text-sm font-mono uppercase tracking-[0.2em] font-bold hover:bg-emerald-400 transition-all duration-300 transform hover:-translate-y-1 shadow-[0_0_40px_rgba(16,185,129,0.3)] hover:shadow-[0_0_60px_rgba(16,185,129,0.5)]"
                >
                  Schedule a Facility Tour
                </a>
              </div>
            </section>

            <Contact />
          </motion.div>
        </main>

        <Footer />
      </div>
    </AnimatePresence>
  );
}
