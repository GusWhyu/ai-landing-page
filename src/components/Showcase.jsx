import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Bell, CheckCircle2, Zap } from 'lucide-react';

const Showcase = () => {
  return (
    <section className="py-32 relative z-10 overflow-hidden border-y border-white/[0.05] bg-white/[0.01]">
      <div className="max-w-7xl mx-auto px-6 relative">
        
        {/* Header Section */}
        <div className="text-center mb-20 relative z-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Antarmuka <span className="text-gradient-neon">Masa Depan.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg font-light"
          >
            Pantau, analisis, dan optimalkan alur kerja Anda dalam satu dashboard terpusat yang ditenagai oleh AI kognitif.
          </motion.p>
        </div>

        {/* Dashboard Visual Area */}
        <div className="relative w-full max-w-5xl mx-auto flex justify-center items-center min-h-[500px]">
          
          {/* Main Dashboard Panel */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full max-w-4xl relative z-10 glass-premium rounded-2xl p-6 shadow-2xl shadow-primary/10 border-white/10"
          >
            {/* Header Dashboard */}
            <div className="flex justify-between items-center border-b border-white/10 pb-4 mb-6">
              <div className="flex gap-3">
                <div className="w-12 h-4 rounded-full bg-white/10 animate-pulse"></div>
                <div className="w-24 h-4 rounded-full bg-white/5"></div>
              </div>
              <Activity className="w-5 h-5 text-accent" />
            </div>

            {/* Content Area (Chart Mockup) */}
            <div className="w-full h-64 bg-gradient-to-t from-primary/20 to-transparent rounded-xl border border-white/5 relative flex items-end px-4 pb-4 gap-4">
              {/* Bars */}
              {[40, 70, 45, 90, 65, 100, 55].map((height, i) => (
                <motion.div 
                  key={i}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${height}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 1, type: "spring" }}
                  className="flex-1 bg-gradient-to-t from-primary to-accent rounded-t-sm opacity-80"
                ></motion.div>
              ))}
            </div>
          </motion.div>

          {/* Floating Card 1: Notification (Kiri Atas) */}
          <motion.div 
            initial={{ opacity: 0, x: -50, y: 20 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
            animate={{ y: [0, -15, 0] }}
            // Animasi melayang terus menerus
            transition={{ y: { duration: 4, repeat: Infinity, ease: "easeInOut" } }}
            className="absolute -left-10 md:left-0 top-10 z-20 glass-premium p-4 rounded-2xl border-l-2 border-l-secondary flex items-start gap-4 shadow-xl"
          >
            <div className="p-2 rounded-full bg-secondary/20 text-secondary">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <p className="text-white font-medium text-sm">Model Selesai Dilatih</p>
              <p className="text-gray-400 text-xs mt-1">Akurasi meningkat 14.5%</p>
            </div>
          </motion.div>

          {/* Floating Card 2: Optimization (Kanan Bawah) */}
          <motion.div 
            initial={{ opacity: 0, x: 50, y: -20 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, duration: 0.6 }}
            animate={{ y: [0, 15, 0] }}
            transition={{ y: { duration: 5, repeat: Infinity, ease: "easeInOut" } }}
            className="absolute -right-10 md:right-10 bottom-10 z-20 glass-premium p-4 rounded-2xl border-l-2 border-l-accent flex items-start gap-4 shadow-xl"
          >
            <div className="p-2 rounded-full bg-accent/20 text-accent">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <p className="text-white font-medium text-sm">Automasi Aktif</p>
              <p className="text-gray-400 text-xs mt-1">Menghemat 45 jam/minggu</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Showcase;