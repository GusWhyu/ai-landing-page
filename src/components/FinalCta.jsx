import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const FinalCta = () => {
  return (
    <section className="relative py-32 overflow-hidden border-t border-white/5">
      {/* Background Cinematic Gradient Terpusat */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/10"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-full bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 blur-[100px] rounded-full pointer-events-none opacity-50"></div>
      
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-premium p-12 md:p-20 rounded-[3rem] border border-white/10 shadow-[0_0_50px_rgba(168,85,247,0.15)] relative overflow-hidden group"
        >
          {/* Animasi Cahaya Lewat (Sweep Effect) */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite] skew-x-12"></div>

          <Sparkles className="w-12 h-12 text-primary mx-auto mb-8 animate-pulse-slow" />
          
          <h2 className="text-5xl md:text-6xl font-extrabold mb-8 tracking-tight">
            Siap untuk <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-primary to-secondary">Masa Depan?</span>
          </h2>
          
          <p className="text-gray-400 text-lg mb-12 max-w-xl mx-auto font-light">
            Bergabunglah dengan ribuan perusahaan visioner yang telah mempercayakan infrastruktur AI mereka pada NexAI.
          </p>
          
          <button className="relative inline-flex h-16 overflow-hidden rounded-full p-[1px] focus:outline-none hover:scale-105 transition-transform duration-300 shadow-[0_0_40px_rgba(168,85,247,0.4)]">
            <span className="absolute inset-[-1000%] animate-[shimmer_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#a855f7_50%,#E2CBFF_100%)]" />
            <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-background px-10 py-2 text-lg font-bold text-white backdrop-blur-3xl gap-3">
              Mulai Project Anda <ArrowRight className="w-5 h-5" />
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCta;