"use client"

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Plus, 
  Paperclip, 
  FileText, 
  MessageSquare, 
  Mic, 
  ArrowUp,
  ChevronDown
} from 'lucide-react'
import { Navbar } from '@/components/Navbar'

export default function ChatPage() {
  const [input, setInput] = useState('')

  return (
    <main className="min-h-screen bg-[#0a0a0a] relative overflow-hidden flex flex-col">
      {/* Background Mesh Gradient */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#10b981]/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#10b981]/10 rounded-full blur-[150px]" />
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-[#0ea5e9]/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[10%] left-[20%] w-[35%] h-[35%] bg-[#8b5cf6]/5 rounded-full blur-[110px]" />
        
        {/* Animated Mesh Gradients - mimicking the image's vibrant look */}
        <div className="absolute inset-0 opacity-40">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-tr from-[#10b981]/20 via-transparent to-[#0ea5e9]/10 blur-[100px]" />
           <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#10b981]/10 to-transparent blur-[80px]" />
        </div>
      </div>

      <Navbar />

      <div className="flex-1 flex flex-col items-center justify-center relative z-10 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-10"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            What should we build, <span className="text-[#10b981]">shaz?</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full max-w-2xl"
        >
          <div className="bg-[#171717]/80 backdrop-blur-2xl border border-white/10 rounded-[32px] p-4 shadow-2xl">
            <textarea
              placeholder="Ask Orchids to create an internal tool that..."
              className="w-full bg-transparent border-none focus:ring-0 text-white placeholder:text-white/30 resize-none h-24 p-2 text-lg no-scrollbar"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-full hover:bg-white/5 text-white/40 transition-colors">
                  <Plus className="w-5 h-5" />
                </button>
                <button className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/60 text-sm hover:bg-white/10 transition-colors">
                  <Paperclip className="w-4 h-4" />
                  <span>Attach</span>
                </button>
                <button className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/60 text-sm hover:bg-white/10 transition-colors">
                  <FileText className="w-4 h-4" />
                  <span>Theme</span>
                  <ChevronDown className="w-3 h-3 opacity-50" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button className="flex items-center gap-2 px-4 py-2 rounded-full text-white/40 text-sm hover:text-white transition-colors">
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat</span>
                </button>
                <button className="p-2 rounded-full text-white/40 hover:text-white transition-colors">
                  <Mic className="w-5 h-5" />
                </button>
                <button 
                  disabled={!input.trim()}
                  className={`p-2.5 rounded-full transition-all duration-300 ${
                    input.trim() 
                      ? 'bg-[#10b981] text-black shadow-[0_0_20px_rgba(16,185,129,0.4)]' 
                      : 'bg-white/10 text-white/20 cursor-not-allowed'
                  }`}
                >
                  <ArrowUp className="w-5 h-5 font-bold" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Suggestions / Features underneath (optional, but looks good) */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
           {['Create a landing page', 'Debug my react code', 'Optimize database', 'Build a dashboard'].map((text, i) => (
             <motion.button
               key={text}
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.4 + (i * 0.1) }}
               className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white/40 text-[12px] hover:border-[#10b981]/30 hover:bg-[#10b981]/5 hover:text-[#10b981] transition-all duration-300"
             >
               {text}
             </motion.button>
           ))}
        </div>
      </div>

      <footer className="py-8 text-center relative z-10">
        <p className="text-white/20 text-[11px] font-medium tracking-wide">
          POWERED BY ORCHIDS AI · v1.2.0
        </p>
      </footer>
    </main>
  )
}
