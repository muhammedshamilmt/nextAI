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
  ChevronDown,
  ArrowRight,
  MoreHorizontal
} from 'lucide-react'
import { Navbar } from '@/components/Navbar'

import Link from 'next/link'

const PROJECTS = [
  {
    id: 1,
    title: "Certified Launchpad",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
    user: "hisham797",
    avatar: "https://i.pravatar.cc/150?u=1",
    lastViewed: "11 minutes ago"
  },
  {
    id: 2,
    title: "Prototype Voice (09)",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2340&auto=format&fit=crop",
    user: "hisham797",
    avatar: "https://i.pravatar.cc/150?u=1",
    lastViewed: "22 days ago"
  },
  {
    id: 3,
    title: "Student Fund Manager",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=2340&auto=format&fit=crop",
    user: "hisham797",
    avatar: "https://i.pravatar.cc/150?u=1",
    lastViewed: "1 month ago"
  },
  {
    id: 4,
    title: "Student Ledger",
    image: "https://images.unsplash.com/photo-1542744094-24638eff58bb?q=80&w=2342&auto=format&fit=crop",
    user: "hisham797",
    avatar: "https://i.pravatar.cc/150?u=1",
    lastViewed: "1 month ago"
  }
]

const TABS = ["Recently viewed", "My projects", "Shared with me", "Templates"]

export default function ChatPage() {
  const [input, setInput] = useState('')
  const [activeTab, setActiveTab] = useState("Recently viewed")

  return (
    <main className="min-h-screen bg-[#0a0a0a] relative overflow-hidden flex flex-col">
      {/* Background Mesh Gradient */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#10b981]/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#10b981]/10 rounded-full blur-[150px]" />
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-[#0ea5e9]/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[10%] left-[20%] w-[35%] h-[35%] bg-[#8b5cf6]/5 rounded-full blur-[110px]" />
        
        {/* Animated Mesh Gradients */}
        <div className="absolute inset-0 opacity-40">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-tr from-[#10b981]/20 via-transparent to-[#0ea5e9]/10 blur-[100px]" />
           <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#10b981]/10 to-transparent blur-[80px]" />
        </div>
      </div>

      <Navbar />

      <div className="flex-1 flex flex-col items-center relative z-10 px-6 pt-20 pb-32">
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
          className="w-full max-w-2xl mb-24"
        >
          <div className="bg-[#171717]/80 backdrop-blur-2xl border border-white/10 rounded-[32px] p-4 shadow-2xl">
            <textarea
              placeholder="Ask Orchids to create an internal tool that..."
              className="w-full outline-none bg-transparent border-none focus:ring-0 text-white placeholder:text-white/30 resize-none h-24 p-2 text-lg no-scrollbar"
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
              </div>

              <div className="flex items-center gap-2">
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

        {/* Projects Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="w-full max-w-7xl"
        >
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4 overflow-x-auto no-scrollbar pb-2">
              {TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                    activeTab === tab 
                      ? 'bg-white/10 text-white' 
                      : 'text-white/40 hover:text-white/60'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <button className="flex items-center gap-2 text-white/40 hover:text-white transition-colors text-sm font-medium group">
              Browse all <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {PROJECTS.map((project, index) => (
                <Link 
                  href={`/projects/${project.id}`}
                  key={project.id}
                  className="block"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                    className="group cursor-pointer"
                  >
                    <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-4 border border-white/5 bg-[#171717] group-hover:border-white/20 transition-all shadow-lg group-hover:shadow-[#10b981]/5">
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    
                    <div className="flex items-start justify-between gap-3 px-1">
                      <div className="flex items-center gap-3">
                        <img 
                          src={project.avatar} 
                          alt={project.user}
                          className="w-8 h-8 rounded-full border border-white/10"
                        />
                        <div>
                          <h3 className="text-white font-medium text-sm line-clamp-1 group-hover:text-[#10b981] transition-colors">
                            {project.title}
                          </h3>
                          <p className="text-white/40 text-xs mt-0.5">
                            {project.user} · Viewed {project.lastViewed}
                          </p>
                        </div>
                      </div>
                      <button className="p-1.5 rounded-lg hover:bg-white/5 text-white/40 opacity-0 group-hover:opacity-100 transition-all">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
        </motion.div>
      </div>

      <footer className="py-8 text-center relative z-10">
        <p className="text-white/20 text-[11px] font-medium tracking-wide">
          POWERED BY ORCHIDS AI · v1.2.0
        </p>
      </footer>
    </main>
  )
}
