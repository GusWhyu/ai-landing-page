import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Zap, Shield, LineChart, Globe, GitMerge } from 'lucide-react';

// Data fitur agar kode lebih rapi dan dinamis
const features = [
  {
    icon: <Cpu className="w-6 h-6" />,
    title: "Neural Processing",
    desc: "Pemrosesan bahasa alami tingkat lanjut yang dilatih dengan data spesifik industri Anda.",
    color: "from-primary"
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Real-time Analytics",
    desc: "Dapatkan wawasan instan dengan latensi pemrosesan data dalam hitungan mikrodetik.",
    color: "from-secondary"
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Enterprise Security",
    desc: "Enkripsi tingkat militer dan infrastruktur yang sepenuhnya mematuhi standar SOC2.",
    color: "from-accent"
  },
  {
    icon: <LineChart className="w-6 h-6" />,
    title: "Predictive Models",
    desc: "Prakirakan tren pasar dengan akurasi 99.9% menggunakan data historis jutaan titik.",
    color: "from-primary"
  },
  {
    icon: <Globe className="w-6 h-6" />,
    title: "Global Scale",
    desc: "Komputasi edge (Edge Computing) yang tersebar di 150+ lokasi server seluruh dunia.",
    color: "from-secondary"
  },
  {
    icon: <GitMerge className="w-6 h-6" />,
    title: "Workflow Automation",
    desc: "Hubungkan lebih dari 1000+ aplikasi untuk mengotomatisasi tugas repetitif harian.",
    color: "from-accent"
  }
];

const Features = () => {
  return (
    <section id="features" className="py-32 relative z-10 overflow-hidden">
      {/* Background Glow Spots untuk Section ini */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/10 blur-[120px] rounded-full pointer-events-none -translate-y-1/2 -translate-x-1/2"></div>
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-accent/10 blur-[120px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            <span className="text-sm text-gray-300 font-medium tracking-wide">Infrastruktur Inti</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Ditenagai oleh <span className="text-gradient-neon">Kecerdasan</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg font-light"
          >
            Semua instrumen yang Anda butuhkan untuk mendominasi pasar dan membawa operasional bisnis Anda ke era masa depan.
          </motion.p>
        </div>

        {/* Grid Kartu Fitur */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }} // Efek terangkat (Lift Effect)
              className="group relative"
            >
              {/* Efek Neon Glow di belakang kartu yang muncul saat di-hover */}
              <div className={`absolute -inset-0.5 bg-gradient-to-br ${feature.color} to-transparent rounded-3xl blur-lg opacity-0 group-hover:opacity-30 transition duration-500`}></div>
              
              {/* Kartu Utama */}
              <div className="relative h-full glass-premium p-8 rounded-3xl hover:border-white/20 transition-all duration-500 overflow-hidden">
                
                {/* Garis cahaya halus di bagian atas kartu */}
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Icon Container dengan Micro-interaction */}
                <div className="relative w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-white/[0.08] transition-all duration-300">
                  <div className={`text-gray-400 group-hover:text-white transition-colors duration-300`}>
                    {feature.icon}
                  </div>
                </div>

                {/* Teks */}
                <h3 className="text-xl font-semibold text-white mb-3 tracking-wide">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed font-light text-sm">
                  {feature.desc}
                </p>
                
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;