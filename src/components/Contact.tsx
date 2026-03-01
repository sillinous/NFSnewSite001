import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your interest! In a real application, this would send your message to the National Foodworks team.');
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden bg-[#030303]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 tracking-tighter text-gradient">
              START YOUR <span className="italic font-serif text-emerald-400 font-medium">JOURNEY</span>
            </h2>
            <p className="text-white/50 text-xl font-light mb-16 leading-relaxed">
              Ready to scale your production or innovate a new product? Our team of experts 
              is here to guide you through every step of the process.
            </p>

            <div className="space-y-10">
              <div className="flex items-start gap-6 group cursor-pointer">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center shrink-0 group-hover:bg-emerald-500 group-hover:text-black transition-all duration-500 text-emerald-400">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1 tracking-tight">Email Us</h4>
                  <p className="text-white/50 font-light group-hover:text-white/80 transition-colors duration-300">info@nationalfoodworks.com</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group cursor-pointer">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center shrink-0 group-hover:bg-emerald-500 group-hover:text-black transition-all duration-500 text-emerald-400">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1 tracking-tight">Call Us</h4>
                  <p className="text-white/50 font-light group-hover:text-white/80 transition-colors duration-300">(217) 330-6332</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group cursor-pointer">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center shrink-0 group-hover:bg-emerald-500 group-hover:text-black transition-all duration-500 text-emerald-400">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1 tracking-tight">Visit Facility</h4>
                  <p className="text-white/50 font-light group-hover:text-white/80 transition-colors duration-300 max-w-[250px] mb-6">
                    575 N Brush College Rd<br/>
                    Decatur, IL 62521
                  </p>
                  <div className="w-full h-48 rounded-2xl overflow-hidden border border-white/10 opacity-70 group-hover:opacity-100 transition-opacity duration-500">
                    <iframe 
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3056.402506660707!2d-88.9169145233664!3d39.84271819438061!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8874b1c70e9a5c5b%3A0x8b3e8b8b8b8b8b8b!2s575%20N%20Brush%20College%20Rd%2C%20Decatur%2C%20IL%2062521!5e0!3m2!1sen!2sus!4v1709312345678!5m2!1sen!2sus" 
                      width="100%" 
                      height="100%" 
                      style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) grayscale(20%)' }} 
                      allowFullScreen 
                      loading="lazy" 
                      referrerPolicy="no-referrer-when-downgrade"
                      title="National Foodworks Services Location"
                    ></iframe>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="p-10 md:p-14 rounded-3xl glass-panel shadow-[0_0_40px_rgba(0,0,0,0.5)]"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-400">Full Name</label>
                  <input 
                    type="text" 
                    required
                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-emerald-500 focus:bg-white/[0.05] transition-all text-white font-light placeholder:text-white/20"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-400">Email Address</label>
                  <input 
                    type="email" 
                    required
                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-emerald-500 focus:bg-white/[0.05] transition-all text-white font-light placeholder:text-white/20"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-400">Company Name</label>
                <input 
                  type="text" 
                  className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-emerald-500 focus:bg-white/[0.05] transition-all text-white font-light placeholder:text-white/20"
                  placeholder="Your Brand Inc."
                />
              </div>

              <div className="space-y-3">
                <label className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-400">How can we help?</label>
                <textarea 
                  rows={4}
                  required
                  className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-emerald-500 focus:bg-white/[0.05] transition-all text-white font-light placeholder:text-white/20 resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold py-5 rounded-xl flex items-center justify-center gap-3 transition-all duration-300 group shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]"
              >
                <span className="tracking-wide">SEND INQUIRY</span>
                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
