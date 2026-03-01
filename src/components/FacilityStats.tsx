import React from 'react';
import { motion } from 'motion/react';
import { MapPin, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const FacilityStats = () => {
  return (
    <section id="facility" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 tracking-tighter text-gradient">
            OUR <span className="italic font-serif text-emerald-400 font-medium">FACILITY</span>
          </h2>
          <p className="text-white/50 text-xl font-light max-w-2xl mx-auto leading-relaxed">
            A 40,000-sq.-ft. facility ready to help scale up your next product, located in the heart of the Midwest.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Location Card */}
          <div className="md:col-span-2 relative h-[400px] rounded-3xl overflow-hidden group">
            <img 
              src="https://picsum.photos/seed/factory/1200/800" 
              alt="Facility" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-[#030303]/40 to-transparent" />
            <div className="absolute bottom-10 left-10">
              <div className="flex items-center gap-2 text-emerald-400 mb-3">
                <MapPin className="w-4 h-4" />
                <span className="text-xs font-mono uppercase tracking-[0.2em]">Decatur, Illinois</span>
              </div>
              <h3 className="text-4xl font-bold mb-3 tracking-tight">Strategic Midwest Hub</h3>
              <p className="text-white/70 max-w-md font-light leading-relaxed">
                Our location in the Midwest gives us excellent access to the interstate system, providing unparalleled 
                access to raw materials and major distribution routes.
              </p>
            </div>
          </div>

          {/* Certification Card */}
          <div className="bg-emerald-500 p-10 rounded-3xl flex flex-col justify-between text-[#030303] shadow-[0_0_40px_rgba(16,185,129,0.15)] relative overflow-hidden">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/20 blur-3xl rounded-full" />
            <ShieldCheck className="w-12 h-12 mb-8 relative z-10" />
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-3 tracking-tight">FSSC 22000</h3>
              <p className="text-sm font-medium opacity-90 leading-relaxed">
                Audited by Merieux Nutrisciences - Silliker. We are FDA regulated and up to ISO standards, ensuring your products are manufactured with uncompromising quality.
              </p>
            </div>
          </div>

          {/* Impact Stats */}
          <div className="glass-panel p-10 rounded-3xl flex flex-col justify-center items-center text-center hover:bg-white/[0.04] transition-colors">
            <span className="text-6xl font-bold text-emerald-400 mb-3 tracking-tighter">40k</span>
            <span className="text-xs uppercase tracking-[0.2em] text-white/40 font-mono">Square Feet</span>
          </div>

          <div className="glass-panel p-10 rounded-3xl flex flex-col justify-center items-center text-center hover:bg-white/[0.04] transition-colors">
            <span className="text-6xl font-bold text-emerald-400 mb-3 tracking-tighter">GMP</span>
            <span className="text-xs uppercase tracking-[0.2em] text-white/40 font-mono">& FSP Compliant</span>
          </div>

          <div className="glass-panel p-10 rounded-3xl flex flex-col justify-center items-start text-left hover:bg-white/[0.04] transition-colors">
            <span className="text-xs uppercase tracking-[0.2em] text-emerald-400 font-mono mb-4">Certified Products</span>
            <ul className="space-y-3 w-full">
              {['Gluten Free', 'Kosher', 'Non-GMO', 'Organic'].map(cert => (
                <li key={cert} className="flex items-center gap-3 text-sm text-white/70 font-light">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  {cert}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
