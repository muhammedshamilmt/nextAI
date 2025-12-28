"use client"

import React, { useRef } from 'react'
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion'
import { 
  Linkedin,
  Github
} from 'lucide-react'

const DiscordIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.419-2.157 2.419zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.419-2.157 2.419z" />
  </svg>
)

const XIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932L18.901 1.153zM17.61 20.644h2.039L6.486 3.24H4.298l13.312 17.403z" />
  </svg>
)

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
                 <XIcon className="w-5 h-5" />
               </a>
               <a href="#" className="text-white/40 hover:text-[#10b981] transition-colors">
                 <Linkedin className="w-5 h-5" />
               </a>
             </div>
           </div>

           <div>
             <h3 className="text-white font-bold mb-8 text-sm uppercase tracking-widest">Company</h3>
               <ul className="space-y-1">
                   {[
                     { name: 'Enterprise', href: '/enterprise' },
                     { name: 'Pricing', href: '/pricing' },
                   { name: 'Careers', href: '#' },
                   { name: 'Privacy Policy', href: '/privacy' },
                   { name: 'Terms of Service', href: '/terms' }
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
             <ul className="space-y-1">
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
             <ul className="space-y-1">
               {[
                 { name: 'Discord', href: '#', icon: DiscordIcon },
                 { name: 'X', href: '#', icon: XIcon },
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
              {[
                { name: 'Terms of Service', href: '/terms' },
                { name: 'Privacy Policy', href: '/privacy' },
                { name: 'Licensing', href: '#' }
              ].map((link) => (
                <a key={link.name} href={link.href} className="text-white/40 hover:text-[#10b981] transition-colors text-[12px] font-medium tracking-wide">
                  {link.name}
                </a>
              ))}
            </div>
        </div>
      </div>
    </footer>
  )
}
