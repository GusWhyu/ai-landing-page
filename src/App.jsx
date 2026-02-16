import React from 'react';
import BackgroundMesh from './components/BackgroundMesh';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Solutions from './components/Solutions'; // Import Solutions
import Showcase from './components/Showcase';
import Pricing from './components/Pricing';
import Testimonial from './components/Testimonial';
import Contact from './components/Contact';     // Import Contact
import FinalCta from './components/FinalCta';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative min-h-screen bg-background text-white selection:bg-primary/30 selection:text-white font-sans overflow-hidden">
      <BackgroundMesh />
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Trusted Companies */}
        <section className="py-12 border-y border-white/[0.05] bg-white/[0.01] relative z-10">
          <div className="max-w-7xl mx-auto px-6">
            <p className="text-center text-sm text-gray-500 font-medium tracking-widest mb-8 uppercase">Dipercaya oleh tim inovatif di seluruh dunia</p>
            <div className="flex justify-center items-center gap-10 md:gap-20 flex-wrap opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
              <span className="font-extrabold text-xl md:text-2xl tracking-tighter">AcmeCorp</span>
              <span className="font-bold text-xl md:text-2xl tracking-widest">GLOBAL<span className="text-primary">AI</span></span>
              <span className="font-bold text-xl md:text-2xl tracking-widest">QUANTUM</span>
              <span className="font-black text-xl md:text-2xl italic tracking-tight">NEXUS</span>
              <span className="font-semibold text-xl md:text-2xl tracking-widest">StarkInd</span>
            </div>
          </div>
        </section>

        <Features />
        
        {/* Letakkan Solutions setelah Features */}
        <Solutions /> 
        
        <Showcase />
        <Pricing />
        <Testimonial />
        
        {/* Letakkan Contact sebelum FinalCta */}
        <Contact />

        <FinalCta />
      </main>

      <Footer />
    </div>
  );
}

export default App;