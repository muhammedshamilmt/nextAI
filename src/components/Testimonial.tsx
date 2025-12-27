import React from 'react';

export const Testimonial: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24 relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#bef264]/5 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute -bottom-20 -right-20 w-[400px] h-[400px] bg-[#bef264]/10 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="relative bg-[#0c0c0c] border border-white/10 rounded-[48px] p-8 md:p-20 overflow-hidden group">
        {/* Quote Mark Icon */}
        <div className="mb-10">
          <svg width="48" height="36" viewBox="0 0 48 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white opacity-40 group-hover:opacity-100 transition-opacity duration-500">
            <path d="M11.2381 0C4.95238 0 0 5.14286 0 11.4286V24.6429C0 30.9286 4.95238 36 11.2381 36H20.5714V24.6429H11.2381V11.4286H20.5714V0H11.2381ZM38.6667 0C32.381 0 27.4286 5.14286 27.4286 11.4286V24.6429C27.4286 30.9286 32.381 36 38.6667 36H48V24.6429H38.6667V11.4286H48V0H38.6667Z" fill="currentColor"/>
          </svg>
        </div>

        <h2 className="text-xl md:text-4xl font-semibold text-white leading-snug md:leading-tight mb-12 max-w-5xl">
          Personalized, natural language recommendations are now at the fingertips of all our developers at Figma. Our engineers are coding faster, collaborating more effectively, and building better outcomes.
        </h2>

        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full overflow-hidden border border-white/20 bg-white/5 flex items-center justify-center">
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Tonmoy" 
              alt="Tonmoy Khan" 
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h4 className="text-white font-bold text-lg">Tonmoy Khan</h4>
            <p className="text-white/40 text-sm">Lead Designer Paxilly</p>
          </div>
        </div>
        
        {/* Subtle accent glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#bef264]/20 to-transparent blur-3xl opacity-30 group-hover:opacity-50 transition-opacity duration-700" />
      </div>
    </section>
  );
};
