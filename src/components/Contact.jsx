import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    // ID "contact" agar link navbar bisa scroll ke sini
    <section id="contact" className="py-32 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Kiri: Informasi Kontak */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Mari Berkolaborasi <br /> <span className="text-gradient-neon">Menciptakan Masa Depan.</span>
            </h2>
            <p className="text-gray-400 text-lg mb-10 font-light leading-relaxed max-w-md">
              Tim spesialis AI kami siap membantu Anda merancang arsitektur kecerdasan buatan khusus untuk perusahaan Anda.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full glass-premium flex items-center justify-center text-primary">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Email Kami</p>
                  <p className="text-white text-lg font-light">hello@nexai.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full glass-premium flex items-center justify-center text-secondary">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Kantor Pusat</p>
                  <p className="text-white text-lg font-light">Silicon Valley, CA 94025</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Kanan: Formulir Glassmorphism */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-premium p-8 md:p-10 rounded-3xl border border-white/10 relative"
          >
            {/* Glow di belakang form */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-accent/20 blur-2xl opacity-30 -z-10 rounded-3xl"></div>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-gray-400 font-medium ml-1">Nama Lengkap</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-gray-400 font-medium ml-1">Email Perusahaan</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-colors" placeholder="john@company.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-gray-400 font-medium ml-1">Pesan / Kebutuhan</label>
                <textarea rows="4" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-colors resize-none" placeholder="Ceritakan tentang project Anda..."></textarea>
              </div>
              
              <button type="button" className="w-full relative inline-flex h-14 overflow-hidden rounded-xl p-[1px] focus:outline-none hover:scale-[1.02] transition-transform duration-300">
                <span className="absolute inset-[-1000%] animate-[shimmer_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
                <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-xl bg-[#0a0a0f] px-8 py-1 text-sm font-semibold text-white backdrop-blur-3xl gap-2">
                  Kirim Pesan <Send className="w-4 h-4 ml-2" />
                </span>
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;