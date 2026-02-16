import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Star } from 'lucide-react';

const Pricing = () => {
  return (
    <section id="pricing" className="py-32 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="text-center mb-24 relative z-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Investasi untuk <span className="text-gradient-neon">Masa Depan.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg font-light"
          >
            Pilih paket yang sesuai dengan skala tim Anda. Tanpa biaya tersembunyi, batalkan kapan saja.
          </motion.p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          
          {/* Paket 1: Starter */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-premium rounded-3xl p-8 border border-white/5 hover:border-white/20 transition-all flex flex-col h-full mt-8"
          >
            <h3 className="text-xl font-medium text-gray-300 mb-2">Starter</h3>
            <div className="text-4xl font-bold text-white mb-6">$49<span className="text-lg text-gray-500 font-normal">/bulan</span></div>
            <p className="text-gray-400 text-sm mb-8">Sempurna untuk individu dan tim kecil yang baru memulai.</p>
            <ul className="space-y-4 mb-8 flex-grow">
              {['100K API Requests', '3 Custom Models', 'Standard Support', 'Basic Analytics'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                  <CheckCircle2 className="w-5 h-5 text-primary" /> {item}
                </li>
              ))}
            </ul>
            <button className="w-full py-4 rounded-full bg-white/5 hover:bg-white/10 text-white font-medium transition-colors border border-white/10">
              Pilih Starter
            </button>
          </motion.div>

          {/* Paket 2: PRO (SUPER GLOWING & ANIMATED) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative glass-premium rounded-3xl p-1 md:p-1 flex flex-col h-full z-20 md:-mt-8"
          >
            {/* Animasi Gradient Border Mengelilingi Kartu */}
            <div className="absolute inset-0 bg-gradient-to-b from-primary via-secondary to-accent rounded-3xl opacity-100 blur-[2px]"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-primary via-secondary to-accent rounded-3xl opacity-40 blur-xl animate-pulse-slow"></div>
            
            <div className="relative bg-[#05050A] rounded-[22px] p-8 flex flex-col h-full">
              {/* Badge Popular */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-primary to-secondary px-4 py-1.5 rounded-full text-xs font-bold text-white tracking-wider flex items-center gap-1 shadow-[0_0_20px_rgba(236,72,153,0.5)]">
                <Star className="w-3 h-3 fill-white" /> PALING POPULER
              </div>

              <h3 className="text-xl font-medium text-white mb-2">Pro</h3>
              <div className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 mb-6">
                $149<span className="text-lg text-gray-500 font-normal">/bulan</span>
              </div>
              <p className="text-gray-400 text-sm mb-8">Fitur tak terbatas untuk startup yang sedang berkembang pesat.</p>
              
              <ul className="space-y-4 mb-8 flex-grow">
                {['Unlimited API Requests', '15 Custom Models', 'Priority 24/7 Support', 'Advanced Predictive Analytics', 'Custom Integrations'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-100">
                    <CheckCircle2 className="w-5 h-5 text-secondary" /> {item}
                  </li>
                ))}
              </ul>
              <button className="w-full py-4 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition-all shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:scale-105">
                Mulai Uji Coba Gratis
              </button>
            </div>
          </motion.div>

          {/* Paket 3: Enterprise */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="glass-premium rounded-3xl p-8 border border-white/5 hover:border-white/20 transition-all flex flex-col h-full mt-8"
          >
            <h3 className="text-xl font-medium text-gray-300 mb-2">Enterprise</h3>
            <div className="text-4xl font-bold text-white mb-6">Custom</div>
            <p className="text-gray-400 text-sm mb-8">Keamanan dan kontrol maksimal untuk perusahaan berskala besar.</p>
            <ul className="space-y-4 mb-8 flex-grow">
              {['Dedicated Server GPU', 'Unlimited Custom Models', 'SLA 99.99% Guarantee', 'On-Premise Deployment Option', 'Dedicated Success Manager'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                  <CheckCircle2 className="w-5 h-5 text-accent" /> {item}
                </li>
              ))}
            </ul>
            <button className="w-full py-4 rounded-full bg-transparent hover:bg-white/5 text-white font-medium transition-colors border border-white/10">
              Hubungi Sales
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Pricing;