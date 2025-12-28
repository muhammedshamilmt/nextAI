"use client"

import React, { useRef } from 'react'
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion'
import { 
  Twitter, 
  Linkedin,
  Github,
  MessageSquare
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
          Autonity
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
          Autonity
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
              <span className="text-2xl font-bold tracking-tighter text-white">Autonity</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-[240px]">
              The world's most advanced AI-powered coding platform for elite engineering teams.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-white/40 hover:text-[#10b981] transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/40 hover:text-[#10b981] transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/40 hover:text-[#10b981] transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold mb-8 text-sm uppercase tracking-widest">Company</h3>
            <ul className="space-y-2">
              {[
                { name: 'Enterprise', href: '#' },
                { name: 'Pricing', href: '#' },
                { name: 'Careers', href: '#' },
                { name: 'Privacy Policy', href: '#' },
                { name: 'Terms of Service', href: '#' }
              ].map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-white/50 hover:text-[#10b981] transition-colors text-sm font-medium">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-8 text-sm uppercase tracking-widest">Resources</h3>
            <ul className="space-y-2">
              {[
                { name: 'Docs', href: '#' },
                { name: 'Community', href: '#' }
              ].map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-white/50 hover:text-[#10b981] transition-colors text-sm font-medium">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-8 text-sm uppercase tracking-widest">Community</h3>
            <ul className="space-y-2">
              {[
                { name: 'Discord', href: '#', icon: MessageSquare },
                { name: 'X', href: '#', icon: Twitter },
                { name: 'LinkedIn', href: '#', icon: Linkedin }
              ].map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="flex items-center gap-2 text-white/50 hover:text-[#10b981] transition-colors text-sm font-medium group">
                    <link.icon className="w-4 h-4 text-white/30 group-hover:text-[#10b981] transition-colors" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative border-t border-white/5 pt-12 -mx-6 md:-mx-20 overflow-hidden group/footer">
           <FooterSpotlightText />
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/40 text-[12px] font-medium tracking-wide">
            Copyright © 2025 Autonity. All rights reserved.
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
