import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "CTO di TechNova",
    content: "NexAI benar-benar mengubah cara tim engineering kami bekerja. Model prediktifnya menghemat waktu kami hingga 300% dalam sebulan pertama.",
    avatar: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    name: "Michael Chen",
    role: "Head of Data, GlobalCorp",
    content: "Infrastruktur AI paling stabil yang pernah kami gunakan. Skalabilitasnya luar biasa, tanpa ada latensi meskipun memproses jutaan data per detik.",
    avatar: "https://i.pravatar.cc/150?u=michael"
  },
  {
    name: "Elena Rodriguez",
    role: "Founder & CEO, Lumina",
    content: "Dashboard analitiknya terasa hidup. Animasi dan responsivitas UI-nya membuat pemantauan performa AI menjadi pengalaman yang menyenangkan.",
    avatar: "https://i.pravatar.cc/150?u=elena"
  }
];

const Testimonial = () => {
  return (
    <section id="testimonial" className="py-32 relative z-10 overflow-hidden bg-background">
      {/* Efek Cahaya Halus di Latar Belakang */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-secondary/5 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-20">
        
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Dicintai oleh <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary text-glow-premium">Inovator.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg font-light"
          >
            Dengarkan apa kata para pemimpin industri tentang bagaimana NexAI mempercepat pertumbuhan bisnis mereka.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testi, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="glass-premium p-8 rounded-3xl relative group"
            >
              {/* Icon Quote Tipis di Belakang */}
              <Quote className="absolute top-6 right-6 w-12 h-12 text-white/5 group-hover:text-primary/10 transition-colors duration-500 transform rotate-180" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500 drop-shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
                ))}
              </div>
              
              <p className="text-gray-300 leading-relaxed font-light mb-8 relative z-10">
                "{testi.content}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto border-t border-white/10 pt-6">
                <img src={testi.avatar} alt={testi.name} className="w-12 h-12 rounded-full border border-white/20 p-0.5 object-cover" />
                <div>
                  <h4 className="text-white font-medium text-sm">{testi.name}</h4>
                  <p className="text-gray-500 text-xs mt-1">{testi.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;