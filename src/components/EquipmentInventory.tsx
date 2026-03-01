import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Settings, Package, FlaskConical, CheckCircle2, ChevronDown, Play, Calendar, Info } from 'lucide-react';
import { cn } from '../lib/utils';

const equipmentCategories = [
  {
    id: 'processing',
    title: 'Processing & Blending',
    icon: Settings,
    items: [
      { 
        name: "Vertical Hobart Mixers", 
        specs: "Dual units for high-volume mixing", 
        capacity: "140-Quart (x2)",
        use: "Dough, batters, heavy mixing",
        details: {
          motor: "Industrial Grade",
          material: "Food-Grade Stainless Steel Bowl",
          safety: "Bowl guard interlock",
          speeds: "Multiple variable speeds"
        },
        maintenance: "Daily bowl sanitation, Weekly gear inspection",
        videoUrl: "https://picsum.photos/seed/hobart/640/360"
      },
      { 
        name: "Colton Horizontal Mixer", 
        specs: "Heavy-duty horizontal blending", 
        capacity: "High Capacity",
        use: "Dry and wet ingredient blending",
        details: {
          type: "Horizontal Ribbon/Paddle",
          material: "Stainless Steel",
          discharge: "Bottom drop",
          control: "Variable speed"
        },
        maintenance: "Weekly seal inspection, Daily cleaning",
        videoUrl: "https://picsum.photos/seed/colton/640/360"
      },
      { 
        name: "Steam Jacketed Kettle", 
        specs: "Scrape-surface agitation", 
        capacity: "160-Quart",
        use: "Sauces, soups, syrups, melting",
        details: {
          pressure: "High-pressure steam jacket",
          agitation: "Variable speed scrape-surface",
          discharge: "Sanitary valve",
          material: "316 Stainless Steel"
        },
        maintenance: "Daily valve check, Quarterly pressure testing",
        videoUrl: "https://picsum.photos/seed/kettle/640/360"
      },
      { 
        name: "Rotating Rack Ovens", 
        specs: "Dual units for continuous baking", 
        capacity: "Multi-Rack (x2)",
        use: "Baking, roasting, dehydrating",
        details: {
          heating: "High-efficiency burners",
          airflow: "Even-bake rotating system",
          control: "Programmable digital interface",
          steam: "Integrated steam generation"
        },
        maintenance: "Bi-weekly rack alignment, Monthly burner cleaning",
        videoUrl: "https://picsum.photos/seed/oven/640/360"
      },
      { 
        name: "Industrial Food Processor", 
        specs: "High-speed continuous processing", 
        capacity: "10-Liter",
        use: "Vegetable prep, chopping, pureeing",
        details: {
          blades: "Interchangeable industrial blades",
          motor: "High-torque direct drive",
          safety: "Dual-hand operation required",
          cleaning: "Removable bowl and blade assembly"
        },
        maintenance: "Daily blade sharpening, Weekly motor inspection",
        videoUrl: "https://picsum.photos/seed/processor/640/360"
      },
      { 
        name: "Hollymatic Extrusion Machine", 
        specs: "Precision portioning and forming", 
        capacity: "Variable",
        use: "Forming patties, bars, and custom shapes",
        details: {
          forming: "Custom mold plates",
          speed: "Variable speed control",
          feed: "Continuous feed hopper",
          material: "Washdown capable stainless steel"
        },
        maintenance: "Daily mold cleaning, Weekly lubrication",
        videoUrl: "https://picsum.photos/seed/hollymatic/640/360"
      }
    ]
  },
  {
    id: 'copacking',
    title: 'Co-Packing & Forming',
    icon: Package,
    items: [
      { 
        name: "PTL Cold-Form Slab Line", 
        specs: "Dimensions and weights variable", 
        capacity: "High-Speed Continuous",
        use: "Ready-to-eat bars, protein bars, granola bars",
        details: {
          forming: "Adjustable roller system",
          cooling: "Integrated cooling tunnel",
          cutting: "Ultrasonic or guillotine slitting/cutting",
          flexibility: "Quick changeover for different sizes"
        },
        maintenance: "Daily belt sanitation, Weekly roller alignment",
        videoUrl: "https://picsum.photos/seed/ptl/640/360"
      },
      { 
        name: "Barrington Horizontal Flow Wrapper", 
        specs: "High-speed film wrapping", 
        capacity: "Variable High-Speed",
        use: "Individual wrapping for bars and baked goods",
        details: {
          film: "Printed or clear film compatible",
          sealing: "Heated rotary seal jaws",
          registration: "Print registration eye-mark",
          integration: "Direct feed from slab line"
        },
        maintenance: "Daily seal jaw cleaning, Weekly knife sharpening",
        videoUrl: "https://picsum.photos/seed/barrington/640/360"
      }
    ]
  },
  {
    id: 'rd',
    title: 'Quality Control',
    icon: FlaskConical,
    items: [
      { 
        name: "Fortress Metal Detection", 
        specs: "Critical Control Point (CCP)", 
        capacity: "Inline Continuous",
        use: "Contaminant detection and rejection",
        details: {
          sensitivity: "High-precision multi-frequency",
          rejection: "Automatic pneumatic reject",
          logging: "Digital event logging for compliance",
          washdown: "IP69K rated for harsh washdown"
        },
        maintenance: "Daily calibration checks, Monthly sensitivity validation",
        videoUrl: "https://picsum.photos/seed/fortress/640/360"
      }
    ]
  }
];

export const EquipmentInventory = () => {
  const [activeTab, setActiveTab] = React.useState('processing');
  const [expandedItem, setExpandedItem] = React.useState<string | null>(null);

  const toggleExpand = (name: string) => {
    setExpandedItem(expandedItem === name ? null : name);
  };

  return (
    <section id="equipment-inventory" className="py-32 relative bg-[#030303]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 tracking-tighter text-gradient">
            EQUIPMENT <span className="text-emerald-400 italic font-serif font-medium">INVENTORY</span>
          </h2>
          <p className="text-white/50 text-xl font-light max-w-2xl mx-auto leading-relaxed">
            A comprehensive look at our industrial-grade machinery categorized by production capability.
            Click an item to view technical details.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {equipmentCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveTab(cat.id);
                setExpandedItem(null);
              }}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all border",
                activeTab === cat.id 
                  ? "bg-emerald-500 text-black border-emerald-500" 
                  : "bg-white/5 text-white/60 border-white/10 hover:bg-white/10"
              )}
            >
              <cat.icon className="w-4 h-4" />
              {cat.title}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 gap-6">
          {equipmentCategories.find(c => c.id === activeTab)?.items.map((item, idx) => {
            const isExpanded = expandedItem === item.name;
            return (
              <div
                key={item.name}
                className={cn(
                  "group rounded-3xl bg-white/5 border border-white/10 transition-all overflow-hidden",
                  isExpanded ? "border-emerald-500/50 bg-emerald-500/[0.02]" : "hover:border-emerald-500/30"
                )}
              >
                <button
                  onClick={() => toggleExpand(item.name)}
                  className="w-full p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 text-left"
                >
                  <div className="flex items-start gap-4 flex-1">
                    <div className={cn(
                      "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-colors",
                      isExpanded ? "bg-emerald-500 text-black" : "bg-emerald-500/10 text-emerald-500 group-hover:bg-emerald-500 group-hover:text-black"
                    )}>
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-1">
                        <h4 className={cn(
                          "text-xl font-bold transition-colors",
                          isExpanded ? "text-emerald-400" : "group-hover:text-emerald-400"
                        )}>
                          {item.name}
                        </h4>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] uppercase tracking-widest text-white/30 font-mono">Capacity:</span>
                          <span className="text-sm font-mono font-bold text-emerald-500">{item.capacity}</span>
                        </div>
                      </div>
                      <p className="text-sm text-white/40 font-mono mb-2">{item.specs}</p>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] uppercase tracking-widest text-white/30 font-mono">Primary Use:</span>
                        <span className="text-sm text-white/70">{item.use}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-8">
                    <motion.div
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      className="p-2 rounded-full bg-white/5 text-white/40"
                    >
                      <ChevronDown className="w-5 h-5" />
                    </motion.div>
                  </div>
                </button>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-8 border-t border-white/5 pt-8">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                          {/* Technical Specs */}
                          <div className="space-y-6">
                            <div className="flex items-center gap-2 text-emerald-400 mb-4">
                              <Info className="w-4 h-4" />
                              <h5 className="text-xs font-mono uppercase tracking-widest">Technical Specs</h5>
                            </div>
                            <div className="grid grid-cols-1 gap-4">
                              {Object.entries(item.details).map(([key, value]) => (
                                <div key={key} className="flex justify-between items-center py-2 border-b border-white/5">
                                  <span className="text-xs text-white/40 capitalize">{key}</span>
                                  <span className="text-xs font-mono font-bold">{value}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Maintenance & Ops */}
                          <div className="space-y-6">
                            <div className="flex items-center gap-2 text-emerald-400 mb-4">
                              <Calendar className="w-4 h-4" />
                              <h5 className="text-xs font-mono uppercase tracking-widest">Maintenance Schedule</h5>
                            </div>
                            <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                              <p className="text-sm text-white/70 leading-relaxed">
                                {item.maintenance}
                              </p>
                            </div>
                            <div className="p-4 rounded-2xl border border-emerald-500/20 bg-emerald-500/5">
                              <p className="text-[10px] text-emerald-400 uppercase tracking-widest font-bold mb-1">Status</p>
                              <p className="text-sm font-bold">Operational • Certified</p>
                            </div>
                          </div>

                          {/* Video Placeholder */}
                          <div className="space-y-4">
                            <div className="flex items-center gap-2 text-emerald-400 mb-4">
                              <Play className="w-4 h-4" />
                              <h5 className="text-xs font-mono uppercase tracking-widest">Operational View</h5>
                            </div>
                            <div className="relative aspect-video rounded-2xl overflow-hidden group/video cursor-pointer mb-4">
                              <img 
                                src={item.videoUrl} 
                                alt="Operational Video" 
                                className="w-full h-full object-cover opacity-50 group-hover/video:scale-105 transition-transform duration-700"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center text-black shadow-lg shadow-emerald-500/20 group-hover/video:scale-110 transition-transform">
                                  <Play className="w-6 h-6 fill-current" />
                                </div>
                              </div>
                              <div className="absolute bottom-4 left-4 right-4">
                                <p className="text-[10px] font-mono text-white/60 bg-black/60 backdrop-blur-md px-2 py-1 rounded inline-block">
                                  DEMO_FEED_01.MP4
                                </p>
                              </div>
                            </div>
                            <a 
                              href="#contact"
                              className="w-full py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-emerald-500 hover:text-black transition-all text-center text-sm font-bold block"
                            >
                              Request Quote for {item.name}
                            </a>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Capacity Note */}
        <div className="mt-16 p-8 rounded-3xl bg-emerald-500/5 border border-emerald-500/20 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <h4 className="text-xl font-bold mb-2">Custom Configuration Available</h4>
            <p className="text-white/60 text-sm">
              Our facility is designed for modularity. If your product requires specific equipment 
              not listed here, we can often integrate specialized machinery for dedicated production runs.
            </p>
          </div>
          <a 
            href="#contact"
            className="bg-emerald-500 text-black px-8 py-3 rounded-full font-bold hover:bg-emerald-400 transition-all shrink-0"
          >
            Inquire About Capacity
          </a>
        </div>
      </div>
    </section>
  );
};

