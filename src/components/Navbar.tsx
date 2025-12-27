"use client"

import React, { useState, useEffect } from 'react'
import { Zap } from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-5xl px-4 pointer-events-none">
      <div className={`pointer-events-auto flex items-center justify-between bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/10 rounded-full px-6 py-2 transition-all duration-300 ${scrolled ? 'shadow-[0_0_30px_rgba(0,0,0,0.5)]' : ''}`}>
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 flex items-center justify-center relative">
                <div className="absolute inset-0 bg-[#10b981]/20 blur-md rounded-full" />
                <Zap className="w-5 h-5 text-[#10b981] fill-[#10b981] relative z-10" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">Autonity</span>
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-6">
            <Link href="/features" className="text-[13px] font-medium text-white/60 hover:text-white transition-colors">Features</Link>
            <Link href="/pricing" className="text-[13px] font-medium text-white/60 hover:text-white transition-colors">Pricing</Link>
            {['Integrations', 'About', 'Docs'].map((item) => (
              <a 
                key={item} 
                href="#" 
                className="text-[13px] font-medium text-white/60 hover:text-white transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-6">
          <a href="#" className="text-[13px] font-medium text-white/60 hover:text-white">Log in</a>
          <button className="bg-[#1a1a1a] border border-white/10 text-white text-[13px] font-bold px-6 py-2.5 rounded-full hover:bg-[#222] transition-all relative group overflow-hidden">
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="relative z-10">Get Started</span>
          </button>
        </div>
      </div>
    </nav>
  )
}
