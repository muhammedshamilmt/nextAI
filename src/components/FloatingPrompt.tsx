"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const FloatingPrompt = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.6 }}
      className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-xl"
    >
      <div className="bg-[#141414]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-3 flex items-center justify-between shadow-2xl">
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 rounded-lg bg-[#bef264]/20 flex items-center justify-center">
            <span className="text-[#bef264] font-bold text-lg">A</span>
          </div>
          <p className="text-[10px] text-white/60 leading-tight max-w-[180px]">
            Cost-effective solution to generate text in seconds and increasing your conversion rate.
          </p>
        </div>
        <Button className="bg-[#bef264] hover:bg-[#d9ff96] text-black font-bold text-sm px-6 py-3 rounded-xl flex items-center gap-2 transition-all h-auto">
          Get started now
          <ArrowRight size={16} />
        </Button>
      </div>
    </motion.div>
  )
}
