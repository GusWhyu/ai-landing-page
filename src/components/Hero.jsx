import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ChevronRight, Play } from 'lucide-react';

const Hero = () => {
  // Setup animasi beruntun (stagger)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 40, damping: 10 } }
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">
        
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="flex flex-col items-center w-full">
          
          {/* Badge Pengumuman Bercahaya */}
          <motion.div variants={itemVariants} className="relative group cursor-pointer mb-8">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary via-secondary to-accent rounded-full blur opacity-40 group-hover:opacity-70 transition duration-500"></div>
            <div className="relative glass-premium px-5 py-2 rounded-full flex items-center gap-3">
              <Sparkles className="w-4 h-4 text-accent animate-pulse-slow" />
              <span className="text-sm font-medium text-gray-200 tracking-wide">Memperkenalkan NexAI Engine v2.0</span>
              <div className="w-px h-4 bg-white/20"></div>
              <span className="text-sm font-semibold text-primary flex items-center hover:text-white transition-colors">
                Baca Rilis <ChevronRight className="w-4 h-4 ml-1" />
              </span>
            </div>
          </motion.div>

          {/* Headline Raksasa */}
          <motion.h1 variants={itemVariants} className="text-6xl md:text-8xl lg:text-[7.5rem] font-extrabold tracking-tighter mb-6 leading-[1.1]">
            Kecerdasan Buatan <br />
            <span className="text-gradient-neon text-glow-premium pb-2 block">
              Tanpa Batas.
            </span>
          </motion.h1>

          {/* Sub-headline Elegan */}
          <motion.p variants={itemVariants} className="max-w-2xl text-lg md:text-xl text-gray-400 mb-10 leading-relaxed font-light">
            Otomatisasi alur kerja Anda dengan model AI prediktif tercanggih di dunia. Dibangun untuk tim inovatif yang menolak batas kemungkinan.
          </motion.p>

          {/* Tombol Aksi Premium */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-6 items-center">
            {/* Tombol Shimmer (Sangat Populer di Startup AI) */}
            <button className="relative inline-flex h-14 overflow-hidden rounded-full p-[1px] focus:outline-none hover:scale-105 transition-transform duration-300">
              <span className="absolute inset-[-1000%] animate-[shimmer_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
              <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-background px-8 py-1 text-sm font-semibold text-white backdrop-blur-3xl gap-2">
                Mulai Gratis <ChevronRight className="w-4 h-4" />
              </span>
            </button>

            {/* Tombol Play Video */}
            <button className="flex items-center gap-3 px-8 py-4 rounded-full font-semibold text-gray-300 hover:text-white transition-all group">
              <div className="w-10 h-10 rounded-full glass-premium flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                <Play className="w-4 h-4 ml-1" fill="currentColor" />
              </div>
              Lihat Demo
            </button>
          </motion.div>
        </motion.div>

        {/* MOCKUP DASHBOARD MELAYANG (Visualisasi Super Elegan) */}
        <motion.div 
          initial={{ opacity: 0, y: 150 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-24 relative w-full max-w-5xl animate-float group"
        >
          {/* Efek Cahaya di belakang Mockup */}
          <div className="absolute -inset-1 bg-gradient-to-t from-primary/30 via-accent/10 to-transparent rounded-2xl blur-2xl opacity-50 group-hover:opacity-80 transition duration-1000"></div>
          
          <div className="relative glass-premium p-2 md:p-4 rounded-2xl md:rounded-[2rem] border-white/10 overflow-hidden shadow-2xl shadow-primary/20">
            {/* Header Mockup (Titik Apple) */}
            <div className="flex items-center gap-2 px-4 pb-4 pt-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            </div>
            
            {/* Area Konten Mockup */}
            <div className="w-full aspect-video rounded-xl bg-[#0a0a0f] border border-white/5 relative overflow-hidden flex items-center justify-center">
              {/* Garis Grid Latar Belakang Mockup */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
              
              <div className="z-10 text-center">
                <Sparkles className="w-12 h-12 text-primary/50 mx-auto mb-4 animate-pulse-slow" />
                <p className="text-gray-500 font-mono text-sm tracking-widest">[ VISUALISASI AI DASHBOARD BERJALAN DI SINI ]</p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;