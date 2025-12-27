"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { CodeEditor } from './CodeEditor'
import { LogoMarquee } from './LogoMarquee'

export const HeroSection = () => {
  return (
    <section className="pt-40 pb-20 relative">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-[#10b981]/10 border border-[#10b981]/20 px-4 py-1.5 rounded-full mb-8"
        >
          <Sparkles className="w-4 h-4 text-[#10b981]" />
          <span className="text-[13px] font-medium text-[#10b981]">Automate AI Code Generator</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-3xl md:text-[68px] font-light tracking-tight max-w-[1200px] mx-auto mb-10 leading-[1.1] text-white"
        >
          <span className="inline-block md:block whitespace-nowrap">The world&apos;s most widely adopted</span>{" "}
          <span className="text-[#10b981] inline-block md:block whitespace-nowrap">
            AI developer tool.
          </span>
        </motion.h1>

        <CodeEditor />
        <LogoMarquee />
      </div>
    </section>
  )
}
