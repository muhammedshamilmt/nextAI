"use client"

import React from 'react'

export const LogoMarquee = () => {
  const logos = ['Adobe', 'Mercedes-Benz', 'NETFLIX', 'Discord', 'Canva', 'Wish', 'Forbes']
  
  // Duplicate logos for seamless marquee
  const allLogos = [...logos, ...logos, ...logos]

  return (
    <div className="mt-32 w-full max-w-6xl mx-auto px-6 overflow-hidden mask-marquee">
      <div className="flex items-center gap-12 md:gap-20 opacity-40 grayscale brightness-200 animate-marquee-slow w-max">
        {allLogos.map((logo, i) => (
          <span key={`${logo}-${i}`} className="text-xl font-bold text-white tracking-tight shrink-0">
            {logo}
          </span>
        ))}
      </div>
    </div>
  )
}
