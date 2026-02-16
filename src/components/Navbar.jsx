import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'py-4' : 'py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className={`flex items-center justify-between px-6 py-3 rounded-full transition-all duration-300 ${
          scrolled ? 'glass shadow-lg shadow-primary/20' : 'bg-transparent'
        }`}>
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer">
            <BrainCircuit className="w-8 h-8 text-primary" />
            <span className="font-bold text-xl tracking-tight text-white">NexAI<span className="text-primary">.</span></span>
          </div>

          {/* Links - Desktop */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            {['Features', 'Solutions', 'Pricing', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-white transition-colors hover:text-glow">
                {item}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <button className="hidden md:block px-6 py-2 rounded-full bg-white text-black font-semibold text-sm hover:bg-gray-200 transition-all hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            Get Started
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;