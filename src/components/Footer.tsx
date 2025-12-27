"use client"

import React, { useRef, useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion'
import { Twitter, Linkedin, Sun, Moon, Monitor } from 'lucide-react'
import { useTheme } from 'next-themes'
import Link from 'next/link'

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  if (!mounted) return null

  return (
    <div className="flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/10">
      <button
        onClick={() => setTheme('light')}
        className={`p-1.5 rounded-full transition-all ${theme === 'light' ? 'bg-[#10b981] text-black shadow-lg shadow-[#10b981]/20' : 'text-white/40 hover:text-white'}`}
        title="Light Mode"
      >
        <Sun className="w-3.5 h-3.5" />
      </button>
      <button
        onClick={() => setTheme('dark')}
        className={`p-1.5 rounded-full transition-all ${theme === 'dark' ? 'bg-[#10b981] text-black shadow-lg shadow-[#10b981]/20' : 'text-white/40 hover:text-white'}`}
        title="Dark Mode"
      >
        <Moon className="w-3.5 h-3.5" />
      </button>
      <button
        onClick={() => setTheme('system')}
        className={`p-1.5 rounded-full transition-all ${theme === 'system' ? 'bg-[#10b981] text-black shadow-lg shadow-[#10b981]/20' : 'text-white/40 hover:text-white'}`}
        title="System Theme"
      >
        <Monitor className="w-3.5 h-3.5" />
      </button>
    </div>
  )
}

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

const DiscordIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.086 2.157 2.419c0 1.334-.947 2.419-2.157 2.419zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.086 2.157 2.419c0 1.334-.946 2.419-2.157 2.419z"/>
  </svg>
)

const XIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932L18.901 1.153ZM17.61 20.644h2.039L6.486 3.24H4.298L17.61 20.644Z"/>
  </svg>
)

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
          </div>

            <div>
              <h3 className="text-white font-bold mb-8 text-sm uppercase tracking-widest">Company</h3>
              <ul className="space-y-4">
                {[
                  { name: 'Enterprise', href: '#' },
                  { name: 'Pricing', href: '/pricing' },
                  { name: 'Careers', href: '#' },
                  { name: 'Privacy Policy', href: '/privacy' },
                  { name: 'Terms of Service', href: '/terms' }
                ].map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-white/50 hover:text-[#10b981] transition-colors text-sm font-medium">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold mb-8 text-sm uppercase tracking-widest">Resources</h3>
              <ul className="space-y-4">
                <li>
                  <Link href="/docs" className="text-white/50 hover:text-[#10b981] transition-colors text-sm font-medium">
                    Docs
                  </Link>
                </li>
              </ul>
            </div>

          <div>
            <h3 className="text-white font-bold mb-8 text-sm uppercase tracking-widest">Community</h3>
            <div className="flex flex-col gap-4">
              <a href="#" className="flex items-center gap-3 text-white/50 hover:text-[#10b981] transition-all group">
                <DiscordIcon className="w-5 h-5" />
                <span className="text-sm font-medium">Discord</span>
              </a>
              <a href="#" className="flex items-center gap-3 text-white/50 hover:text-[#10b981] transition-all group">
                <XIcon className="w-5 h-5" />
                <span className="text-sm font-medium">X</span>
              </a>
              <a href="#" className="flex items-center gap-3 text-white/50 hover:text-[#10b981] transition-all group">
                <Linkedin className="w-5 h-5" />
                <span className="text-sm font-medium">LinkedIn</span>
              </a>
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
          <div className="flex items-center gap-6">
            <ThemeToggle />
            <div className="flex gap-8">
              {[
                { name: 'Terms of Service', href: '/terms' },
                { name: 'Privacy Policy', href: '/privacy' },
                { name: 'Licensing', href: '#' }
              ].map((item) => (
                <Link key={item.name} href={item.href} className="text-white/40 hover:text-[#10b981] transition-colors text-[12px] font-medium tracking-wide">
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
