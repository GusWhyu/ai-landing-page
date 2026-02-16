import React from 'react';
import { motion } from 'framer-motion';
import { HeartPulse, Landmark, GraduationCap, Briefcase, Megaphone, Headset } from 'lucide-react';

const solutions = [
  { icon: <HeartPulse className="w-8 h-8" />, title: "Healthcare", desc: "Diagnosis prediktif dan analisis data rekam medis secara instan.", color: "text-rose-500" },
  { icon: <Landmark className="w-8 h-8" />, title: "Finance", desc: "Deteksi anomali penipuan real-time dan algoritma kuantitatif.", color: "text-emerald-500" },
  { icon: <GraduationCap className="w-8 h-8" />, title: "Education", desc: "Kurikulum adaptif yang dipersonalisasi oleh AI untuk setiap siswa.", color: "text-blue-500" },
  { icon: <Briefcase className="w-8 h-8" />, title: "Enterprise", desc: "Otomatisasi rantai pasok dan efisiensi operasional tingkat tinggi.", color: "text-primary" },
  { icon: <Megaphone className="w-8 h-8" />, title: "Marketing", desc: "Pembuatan kampanye dinamis berdasarkan analitik sentimen audiens.", color: "text-secondary" },
  { icon: <Headset className="w-8 h-8" />, title: "Customer Support", desc: "Agen virtual 24/7 dengan pemahaman konteks emosional manusia.", color: "text-accent" }
];

const Solutions = () => {
  return (
    // ID "solutions" ini sangat penting agar link navbar berfungsi!
    <section id="solutions" className="py-32 relative z-10 overflow-hidden bg-white/[0.01] border-y border-white/[0.05]">
      <div className="max-w-7xl mx-auto px-6 relative z-20">
        
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Satu AI, <span className="text-gradient-neon">Multi Solusi.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg font-light"
          >
            Arsitektur fleksibel yang dirancang untuk beradaptasi dan memecahkan masalah paling kompleks di industri Anda.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
              className="glass-premium p-8 rounded-3xl flex flex-col gap-4 group cursor-pointer"
            >
              <div className={`${item.color} mb-2 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300`}>
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold text-white tracking-wide">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed font-light">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solutions;