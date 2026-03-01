import React from 'react';
import { motion } from 'motion/react';
import { Settings, Zap, Shield, Database } from 'lucide-react';

const equipmentList = [
  { name: "Liquid Bottling Line", specs: "Hot/Cold Fill, 12-head rotary", capacity: "60-80 BPM", status: "Active" },
  { name: "Dry Blending System", specs: "Ribbon Blender, 2000lb capacity", capacity: "4 batches/hr", status: "Active" },
  { name: "Pouch Filling Machine", specs: "Stand-up & Flat, Zipper capable", capacity: "40 PPM", status: "Active" },
  { name: "Industrial Baking Line", specs: "Continuous Tunnel Oven, 40ft", capacity: "500 units/hr", status: "Active" },
  { name: "Cold Storage Facility", specs: "Refrigerated & Frozen zones", capacity: "200 Pallets", status: "Active" },
  { name: "Labeling Automation", specs: "Wrap-around & Front/Back", capacity: "120 BPM", status: "Active" },
];

export const Equipment = () => {
  return (
    <section id="equipment" className="py-24 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-4xl font-bold mb-4">TECHNICAL <span className="text-emerald-500">EQUIPMENT</span></h2>
          <p className="text-white/50">Precision machinery for high-performance food production.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Stats/Overview */}
          <div className="lg:col-span-1 space-y-6">
            <div className="p-8 rounded-3xl glass-panel">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-500">
                  <Settings className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold">Facility Specs</h4>
                  <p className="text-xs text-white/40 font-mono">System Health: Optimal</p>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  { label: "Total Area", value: "40,000 SQ FT" },
                  { label: "Production Lines", value: "6 Active" },
                  { label: "Certification", value: "SQF LEVEL 2" },
                  { label: "Power Grid", value: "Industrial Grade" }
                ].map((stat) => (
                  <div key={stat.label} className="flex justify-between items-center py-2 border-b border-white/5">
                    <span className="text-sm text-white/40">{stat.label}</span>
                    <span className="text-sm font-mono font-bold">{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-emerald-500 text-black">
              <Zap className="w-8 h-8 mb-4" />
              <h4 className="text-xl font-bold mb-2">High Efficiency</h4>
              <p className="text-sm opacity-80 leading-relaxed">
                Our equipment is maintained to the highest standards, ensuring minimal 
                downtime and maximum yield for your production runs.
              </p>
            </div>
          </div>

          {/* Right: Equipment Table */}
          <div className="lg:col-span-2">
            <div className="rounded-3xl border border-white/10 overflow-hidden bg-black/40">
              <div className="grid grid-cols-4 p-6 border-b border-white/10 text-[10px] uppercase tracking-widest font-mono text-white/40">
                <div className="col-span-1">Equipment Name</div>
                <div className="col-span-1">Specifications</div>
                <div className="col-span-1">Capacity</div>
                <div className="col-span-1 text-right">Status</div>
              </div>
              <div className="divide-y divide-white/5">
                {equipmentList.map((item, idx) => (
                  <motion.div 
                    key={item.name}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-4 p-6 hover:bg-white/5 transition-colors group cursor-default"
                  >
                    <div className="col-span-1 font-bold text-sm group-hover:text-emerald-400 transition-colors">{item.name}</div>
                    <div className="col-span-1 text-xs text-white/50">{item.specs}</div>
                    <div className="col-span-1 text-xs font-mono">{item.capacity}</div>
                    <div className="col-span-1 text-right">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 text-[10px] font-bold uppercase">
                        <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
                        {item.status}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
