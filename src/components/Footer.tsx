import React from 'react';
import { Factory, Mail, Phone, MapPin, Linkedin, Facebook, Instagram } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-[#030303] border-t border-white/5 pt-32 pb-12 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                <Factory className="text-black w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tighter">NATIONAL FOODWORKS</span>
            </div>
            <p className="text-white/50 max-w-sm mb-10 leading-relaxed font-light text-lg">
              Empowering food entrepreneurs and established brands with world-class 
              manufacturing, innovation, and distribution solutions in Decatur, Illinois.
            </p>
            <div className="flex gap-4">
              <a href="https://www.linkedin.com/company/national-foodworks-services-llc/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-emerald-500 hover:text-black hover:border-emerald-500 transition-all duration-300 group">
                <Linkedin className="w-5 h-5 text-white/70 group-hover:text-black transition-colors" />
              </a>
              <a href="https://www.facebook.com/nationalfoodworks/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-emerald-500 hover:text-black hover:border-emerald-500 transition-all duration-300 group">
                <Facebook className="w-5 h-5 text-white/70 group-hover:text-black transition-colors" />
              </a>
              <a href="https://www.instagram.com/nationalfoodworks/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-emerald-500 hover:text-black hover:border-emerald-500 transition-all duration-300 group">
                <Instagram className="w-5 h-5 text-white/70 group-hover:text-black transition-colors" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-8 uppercase text-xs tracking-[0.2em] text-emerald-400 font-mono">Contact</h4>
            <ul className="space-y-6 text-sm text-white/60 font-light">
              <li className="flex items-center gap-4 group cursor-pointer">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors">
                  <Mail className="w-4 h-4 text-emerald-400" />
                </div>
                <span className="group-hover:text-white transition-colors">info@nationalfoodworks.com</span>
              </li>
              <li className="flex items-center gap-4 group cursor-pointer">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors">
                  <Phone className="w-4 h-4 text-emerald-400" />
                </div>
                <span className="group-hover:text-white transition-colors">(217) 330-6332</span>
              </li>
              <li className="flex items-start gap-4 group cursor-pointer">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-emerald-500/20 transition-colors mt-1">
                  <MapPin className="w-4 h-4 text-emerald-400" />
                </div>
                <span className="group-hover:text-white transition-colors leading-relaxed">
                  575 N Brush College Rd<br />
                  Decatur, IL 62521
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-8 uppercase text-xs tracking-[0.2em] text-emerald-400 font-mono">Quick Links</h4>
            <ul className="space-y-4 text-sm text-white/60 font-light">
              <li><a href="#capabilities" className="hover:text-emerald-400 transition-colors flex items-center gap-2 group"><span className="w-0 h-px bg-emerald-400 transition-all duration-300 group-hover:w-4"></span>Capabilities</a></li>
              <li><a href="#equipment-inventory" className="hover:text-emerald-400 transition-colors flex items-center gap-2 group"><span className="w-0 h-px bg-emerald-400 transition-all duration-300 group-hover:w-4"></span>Equipment Inventory</a></li>
              <li><a href="#process" className="hover:text-emerald-400 transition-colors flex items-center gap-2 group"><span className="w-0 h-px bg-emerald-400 transition-all duration-300 group-hover:w-4"></span>Our Process</a></li>
              <li><a href="#faq" className="hover:text-emerald-400 transition-colors flex items-center gap-2 group"><span className="w-0 h-px bg-emerald-400 transition-all duration-300 group-hover:w-4"></span>FAQ</a></li>
              <li><a href="#contact" className="hover:text-emerald-400 transition-colors flex items-center gap-2 group"><span className="w-0 h-px bg-emerald-400 transition-all duration-300 group-hover:w-4"></span>Contact Us</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-white/30 font-mono uppercase tracking-[0.2em]">
          <span>© {new Date().getFullYear()} National Foodworks Services. All rights reserved.</span>
          <span>Built for Innovation in Decatur, IL</span>
        </div>
      </div>
    </footer>
  );
};
