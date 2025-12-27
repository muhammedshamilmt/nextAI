"use client"

import React, { useRef } from 'react'
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion'
import { 
  Facebook, 
  Instagram, 
  Twitter, 
  Linkedin, 
  MapPin, 
  Mail, 
  Phone 
} from 'lucide-react'

const FooterSpotlightText = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { damping: 20, stiffness: 300 }
  const mX = useSpring(mouseX, springConfig)
  const mY = useSpring(mouseY, springConfig)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full cursor-default"
    >
      <motion.div
        className="absolute inset-0 pointer-events-none opacity-0"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              0px circle at ${mX}px ${mY}px,
              transparent,
              transparent
            )
          `,
        }}
      />
      <div className="relative">
        <motion.h1 
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-[20vw] font-black leading-none tracking-tighter text-white/[0.04] select-none text-center relative z-10"
        >
          NextAi
        </motion.h1>
        <motion.h1 
          className="text-[20vw] font-black leading-none tracking-tighter text-[#10b981] select-none text-center absolute inset-0 z-20 pointer-events-none"
          style={{
            maskImage: useMotionTemplate`
              radial-gradient(
                150px circle at ${mX}px ${mY}px,
                black 0%,
                transparent 100%
              )
            `,
            WebkitMaskImage: useMotionTemplate`
              radial-gradient(
                150px circle at ${mX}px ${mY}px,
                black 0%,
                transparent 100%
              )
            `,
          }}
        >
          NextAi
        </motion.h1>
      </div>
    </div>
  )
}

export const Footer = () => {
  return (
    <footer className="relative bg-[#101010] pt-24 pb-12 px-6 md:px-20 rounded-t-[60px] md:rounded-t-[80px] overflow-hidden">
      <div className="absolute top-0 right-20 w-64 h-64 bg-[#10b981]/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
          <div className="space-y-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 flex items-center justify-center">
                <div className="w-6 h-6 border-2 border-[#10b981] rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-[#10b981] rounded-full" />
                </div>
              </div>
              <span className="text-2xl font-bold tracking-tighter text-white">NextAi</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-[240px]">
              NextAi enables developers and teams to build high-quality applications faster with AI power.
            </p>
            <div>
              <h3 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Follow us</h3>
              <div className="flex gap-3">
                {[
                  { icon: Facebook, label: 'Facebook' },
                  { icon: Twitter, label: 'Twitter' },
                  { icon: Instagram, label: 'Instagram' },
                  { icon: Linkedin, label: 'LinkedIn' }
                ].map((social, i) => (
                  <a 
                    key={i}
                    href="#" 
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full bg-[#10b981]/10 border border-[#10b981]/20 flex items-center justify-center text-[#10b981] hover:bg-[#10b981] hover:text-[#0a0a0a] transition-all duration-300 hover:scale-110"
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold mb-8 text-sm uppercase tracking-widest">Quick Links</h3>
            <ul className="space-y-4">
              {['About us', 'Competencies', 'Certification Process', 'Accreditation'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/50 hover:text-[#10b981] transition-colors text-sm font-medium">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-8 text-sm uppercase tracking-widest">Policies & Resources</h3>
            <ul className="space-y-4">
              {['Impartiality Policy', 'Certification Policy', 'Use Of The AI Mark', 'Sitemap'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/50 hover:text-[#10b981] transition-colors text-sm font-medium">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-8 text-sm uppercase tracking-widest">Reach us</h3>
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <MapPin className="w-5 h-5 text-[#10b981] shrink-0 mt-0.5" />
                <p className="text-white/50 text-sm leading-relaxed">
                  213-4, Tech Hub Bldg,<br />
                  Innovation Street 2,<br />
                  San Francisco, CA, USA
                </p>
              </div>
              <div className="flex gap-4 items-center">
                <Mail className="w-5 h-5 text-[#10b981] shrink-0" />
                <a href="mailto:hello@nextai.com" className="text-white/50 hover:text-[#10b981] transition-colors text-sm">
                  hello@nextai.com
                </a>
              </div>
              <div className="space-y-3">
                <div className="flex gap-4 items-center">
                  <Phone className="w-5 h-5 text-[#10b981] shrink-0" />
                  <a href="tel:+15551234567" className="text-white/50 hover:text-[#10b981] transition-colors text-sm">
                    +1 (555) 123 4567
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative border-t border-white/5 pt-12 -mx-6 md:-mx-20 overflow-hidden group/footer">
           <FooterSpotlightText />
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/40 text-[12px] font-medium tracking-wide">
            Copyright © 2025 NextAi. All rights reserved.
          </p>
          <div className="flex gap-8">
            {['Terms Of Use', 'Privacy Policy', 'Licensing'].map((item) => (
              <a key={item} href="#" className="text-white/40 hover:text-[#10b981] transition-colors text-[12px] font-medium tracking-wide">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
