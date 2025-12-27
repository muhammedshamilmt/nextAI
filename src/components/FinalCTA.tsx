import React from 'react';
import { ArrowRight } from 'lucide-react';

export const FinalCTA: React.FC = () => {
  return (
    <section className="relative py-40 overflow-hidden">
      {/* Massive Glow Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-[#10b981]/10 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-4xl md:text-7xl font-bold text-white mb-6 tracking-tight">
          Code Less, <br />
          <span className="text-[#10b981]">Create More Magic</span>
        </h2>
        <p className="text-white/40 text-lg mb-12 max-w-xl mx-auto">
          Dream it up, then add it to your design
        </p>
        
        <button className="bg-[#10b981] text-black font-bold px-10 py-4 rounded-full hover:bg-[#34d399] transition-all transform hover:scale-105 shadow-[0_0_40px_rgba(16, 185, 129,0.3)] flex items-center gap-2 mx-auto">
          Get a Demo
          <ArrowRight size={20} />
        </button>
      </div>
    </section>
  );
};
