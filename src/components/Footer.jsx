import React from 'react';
import { BrainCircuit, Twitter, Github, Linkedin, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative pt-24 pb-8 overflow-hidden bg-background">
      {/* Garis Pemisah Gradien */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-30"></div>

      {/* Cahaya Latar Belakang */}
      <div className="absolute bottom-[-20%] left-1/2 -translate-x-1/2 w-1/2 h-1/2 bg-primary/10 blur-[150px] rounded-full pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand & Newsletter */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6 cursor-pointer">
              <BrainCircuit className="w-8 h-8 text-primary" />
              <span className="font-bold text-2xl tracking-tight text-white">NexAI<span className="text-primary">.</span></span>
            </div>
            <p className="text-gray-400 mb-6 max-w-sm leading-relaxed font-light">
              Pionir kecerdasan buatan untuk tim modern. Dapatkan update eksklusif mengenai fitur mendatang.
            </p>
            <div className="flex gap-2 max-w-md relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent rounded-lg blur opacity-0 group-hover:opacity-30 transition duration-500"></div>
              <input
                type="email"
                placeholder="Masukkan email Anda"
                className="relative w-full bg-white/5 backdrop-blur-md border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-colors placeholder-gray-500 text-sm"
              />
              <button className="relative px-6 py-3 bg-white text-black font-semibold text-sm rounded-lg hover:bg-gray-200 transition-colors whitespace-nowrap">
                Berlangganan
              </button>
            </div>
          </div>

          {/* Links Navigasi */}
          <div>
            <h4 className="text-white font-semibold mb-6 tracking-wide">Platform</h4>
            <ul className="space-y-3 text-gray-400 text-sm font-light">
              <li><a href="#" className="hover:text-primary transition-colors hover:text-glow-premium">Fitur</a></li>
              <li><a href="#" className="hover:text-primary transition-colors hover:text-glow-premium">Solusi Industri</a></li>
              <li><a href="#" className="hover:text-primary transition-colors hover:text-glow-premium">Harga</a></li>
              <li><a href="#" className="hover:text-primary transition-colors hover:text-glow-premium">Dokumentasi API</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-6 tracking-wide">Perusahaan</h4>
            <ul className="space-y-3 text-gray-400 text-sm font-light">
              <li><a href="#" className="hover:text-primary transition-colors hover:text-glow-premium">Tentang Kami</a></li>
              <li><a href="#" className="hover:text-primary transition-colors hover:text-glow-premium">Karir</a></li>
              <li><a href="#" className="hover:text-primary transition-colors hover:text-glow-premium">Keamanan</a></li>
              <li><a href="#" className="hover:text-primary transition-colors hover:text-glow-premium">Kontak</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Section: Copyright, Socials, & THE CREDIT */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10 gap-6 md:gap-0">
          
          <p className="text-gray-500 text-sm order-3 md:order-1 font-light">
            © {new Date().getFullYear()} NexAI. All rights reserved.
          </p>

          {/* THE CREDIT BY GUSWHYUU */}
          <div className="order-1 md:order-2 glass-premium px-6 py-2.5 rounded-full border border-primary/30 shadow-[0_0_20px_rgba(168,85,247,0.15)] hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:-translate-y-1 transition-all duration-300 cursor-default">
            <p className="text-sm font-medium text-gray-300 flex items-center gap-2">
              Crafted with <Heart className="w-4 h-4 text-secondary fill-secondary animate-pulse" /> by
              <span className="text-gradient-neon font-bold tracking-widest uppercase">
                guswhyuu
              </span>
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex gap-5 order-2 md:order-3">
            <a href="#" className="text-gray-500 hover:text-primary transition-all duration-300 hover:-translate-y-1"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="text-gray-500 hover:text-white transition-all duration-300 hover:-translate-y-1"><Github className="w-5 h-5" /></a>
            <a href="#" className="text-gray-500 hover:text-accent transition-all duration-300 hover:-translate-y-1"><Linkedin className="w-5 h-5" /></a>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;