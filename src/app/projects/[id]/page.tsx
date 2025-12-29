"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ChevronDown, 
  Monitor, 
  Smartphone, 
  Share2, 
  Github, 
  Zap, 
  Upload, 
  MessageSquare, 
  Code2, 
  History, 
  Settings,
  MoreVertical,
  ArrowLeft,
  Search,
  Plus,
  ArrowUp,
  RotateCcw,
  Eye,
  Layout,
  PanelLeftClose,
  PanelLeft
} from 'lucide-react'
import Link from 'next/link'

const CHAT_HISTORY = [
  { id: 1, title: "Design policy and sitemap pages", date: "Dec 8, 12:03 PM", status: "unpublished" },
  { id: 2, title: "updated with removed the schabo font", date: "Dec 8, 6:48 AM", status: "published", active: true },
  { id: 3, title: "Add ISO pages to navbar", date: "Dec 4, 2:57 PM", status: "published" },
  { id: 4, title: "updated hero section", date: "Dec 4, 9:52 AM", status: "published" },
  { id: 5, title: "Add SCHABO font", date: "Dec 3, 4:48 PM", status: "published" },
  { id: 6, title: "Remove welcome splash page", date: "Dec 3, 2:57 PM", status: "published" },
]

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const [activeTab, setActiveTab] = useState<'preview' | 'code' | 'history'>('preview')
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop')
  const [isSidebarOpen, setSidebarOpen] = useState(true)
  const [input, setInput] = useState('')

  return (
    <div className="flex h-screen bg-[#0a0a0a] text-white overflow-hidden">
      {/* Sidebar */}
      <AnimatePresence initial={false}>
        {isSidebarOpen && (
          <motion.aside
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 340, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className="border-r border-white/5 bg-[#0f0f0f] flex flex-col z-20"
          >
            <div className="p-4 border-b border-white/5 flex items-center justify-between">
              <Link href="/chat" className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                <ArrowLeft className="w-5 h-5 text-white/60" />
              </Link>
              <div className="flex items-center gap-1 bg-white/5 px-3 py-1.5 rounded-full border border-white/10 cursor-pointer hover:bg-white/10 transition-colors">
                <span className="text-sm font-medium">Certified Launchpad</span>
                <ChevronDown className="w-4 h-4 text-white/40" />
              </div>
              <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                <RotateCcw className="w-5 h-5 text-white/60" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar p-4">
              <div className="mb-6">
                <h3 className="text-[11px] font-bold text-white/30 uppercase tracking-widest mb-4 px-2">Unpublished</h3>
                <div className="space-y-1">
                  {CHAT_HISTORY.map((item) => (
                    <div
                      key={item.id}
                      className={`group flex flex-col p-3 rounded-xl transition-all cursor-pointer ${
                        item.active 
                          ? 'bg-[#10b981]/10 border border-[#10b981]/20' 
                          : 'hover:bg-white/5 border border-transparent'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <span className={`text-sm font-medium line-clamp-2 ${item.active ? 'text-[#10b981]' : 'text-white/80'}`}>
                          {item.title}
                        </span>
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                          <button className="p-1 hover:bg-white/10 rounded"><RotateCcw className="w-3.5 h-3.5" /></button>
                          <button className="p-1 hover:bg-white/10 rounded"><MoreVertical className="w-3.5 h-3.5" /></button>
                        </div>
                      </div>
                      <span className="text-[10px] text-white/30 mt-2">{item.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Chat Input at Bottom */}
            <div className="p-4 border-t border-white/5">
              <div className="bg-[#171717] rounded-2xl p-3 border border-white/10 shadow-xl">
                <textarea
                  placeholder="Ask Orchids..."
                  className="w-full bg-transparent border-none focus:ring-0 text-sm text-white placeholder:text-white/20 resize-none h-20 no-scrollbar"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                />
                <div className="flex items-center justify-between mt-2">
                  <div className="flex gap-2">
                    <button className="p-1.5 hover:bg-white/5 rounded-lg text-white/40"><Plus className="w-4 h-4" /></button>
                    <button className="p-1.5 hover:bg-white/5 rounded-lg text-white/40"><Layout className="w-4 h-4" /></button>
                  </div>
                  <button 
                    disabled={!input.trim()}
                    className={`p-2 rounded-xl transition-all ${
                      input.trim() ? 'bg-[#10b981] text-black' : 'bg-white/5 text-white/10'
                    }`}
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative">
        {/* Header */}
        <header className="h-16 border-b border-white/5 bg-[#0a0a0a] flex items-center justify-between px-4 z-10">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-white/5 rounded-lg transition-colors text-white/60"
            >
              {isSidebarOpen ? <PanelLeftClose className="w-5 h-5" /> : <PanelLeft className="w-5 h-5" />}
            </button>
            
            <div className="flex items-center bg-[#171717] rounded-xl p-1 border border-white/5">
              <button 
                onClick={() => setActiveTab('preview')}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'preview' ? 'bg-[#10b981] text-black' : 'text-white/60 hover:text-white'
                }`}
              >
                <Eye className="w-4 h-4" />
                Preview
              </button>
              <button 
                onClick={() => setActiveTab('code')}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'code' ? 'bg-[#202020] text-white' : 'text-white/60 hover:text-white'
                }`}
              >
                <Code2 className="w-4 h-4" />
                Code
              </button>
            </div>
          </div>

          <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center bg-[#171717] rounded-xl p-1 border border-white/5">
            <button 
              onClick={() => setDevice('desktop')}
              className={`p-2 rounded-lg transition-all ${
                device === 'desktop' ? 'bg-white/10 text-white shadow-inner' : 'text-white/40 hover:text-white'
              }`}
            >
              <Monitor className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setDevice('mobile')}
              className={`p-2 rounded-lg transition-all ${
                device === 'mobile' ? 'bg-white/10 text-white shadow-inner' : 'text-white/40 hover:text-white'
              }`}
            >
              <Smartphone className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center -space-x-2 mr-4">
              <img src="https://i.pravatar.cc/150?u=1" className="w-8 h-8 rounded-full border-2 border-[#0a0a0a]" alt="" />
              <div className="w-8 h-8 rounded-full bg-[#10b981] flex items-center justify-center text-[10px] font-bold text-black border-2 border-[#0a0a0a]">
                +3
              </div>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm font-medium hover:bg-white/10 transition-all">
              <Share2 className="w-4 h-4" />
              Share
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-black text-sm font-bold hover:bg-white/90 transition-all">
              Publish
            </button>
          </div>
        </header>

        {/* Preview Area */}
        <div className="flex-1 bg-[#121212] p-6 overflow-hidden relative">
          <div 
            className={`mx-auto h-full transition-all duration-500 shadow-2xl rounded-2xl overflow-hidden bg-white border border-white/10 ${
              device === 'desktop' ? 'w-full max-w-6xl' : 'w-[375px]'
            }`}
          >
            {/* Mock Project Content (Crestecert) */}
            <div className="w-full h-full bg-white flex flex-col text-[#111]">
              <div className="p-6 flex items-center justify-between border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold italic">CCS</div>
                  <span className="font-bold text-xl tracking-tight">crestecert</span>
                </div>
                <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-500">
                  <span className="text-black border-b-2 border-black pb-1">Home</span>
                  <span>About us</span>
                  <div className="flex items-center gap-1">Competencies <ChevronDown className="w-4 h-4" /></div>
                  <span>Blog</span>
                  <span>Contact us</span>
                </div>
                <button className="px-6 py-2.5 bg-[#d9f99d] text-black font-bold rounded-full hover:bg-[#bef264] transition-colors flex items-center gap-2">
                  Book a Consultation <ArrowUp className="w-4 h-4 rotate-45" />
                </button>
              </div>

              <div className="flex-1 p-12 flex flex-col items-center text-center">
                <h1 className="text-7xl font-extrabold tracking-tighter mb-8 max-w-3xl leading-[1.1]">
                  Get Your Professional Certification
                </h1>
                
                <div className="relative w-full max-w-4xl mt-12">
                  <div className="absolute top-1/2 left-0 -translate-y-1/2 text-left">
                    <div className="text-gray-400 italic mb-4 text-4xl font-serif">"</div>
                    <p className="max-w-xs text-gray-600 font-medium text-lg">
                      Now you can get certified anywhere, anytime, with our flexible online programs!
                    </p>
                    <div className="mt-8">
                      <span className="text-5xl font-black">10K+</span>
                      <p className="text-gray-400 text-sm mt-1 font-bold">Certifications Issued</p>
                    </div>
                  </div>

                  <img 
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2576&auto=format&fit=crop" 
                    alt="Success"
                    className="w-[500px] h-[600px] object-cover rounded-3xl mx-auto shadow-2xl grayscale-[0.2]"
                  />

                  <div className="absolute top-1/4 right-0 text-right">
                     <div className="flex justify-end gap-1 mb-4 text-[#d9f99d]">
                        {"★★★★★".split("").map((s, i) => <span key={i} className="text-xl">★</span>)}
                     </div>
                     <p className="max-w-xs text-gray-600 font-medium text-lg">
                      "This certification was comprehensive and covered everything I needed to advance my career."
                     </p>
                     <div className="mt-6 flex items-center justify-end gap-3">
                        <div className="text-right">
                          <p className="font-bold text-black">John Martinez</p>
                          <p className="text-gray-400 text-sm">IT Professional</p>
                        </div>
                        <div className="w-12 h-12 rounded-full bg-gray-200 border-2 border-white" />
                     </div>
                  </div>
                </div>

                <div className="flex gap-4 mt-16">
                  <button className="px-10 py-4 bg-[#d9f99d] text-black font-black rounded-2xl text-lg hover:bg-[#bef264] transition-all flex items-center gap-2">
                    Start Certification <ArrowUp className="w-5 h-5 rotate-45" />
                  </button>
                  <button className="px-10 py-4 border-2 border-gray-100 text-black font-black rounded-2xl text-lg hover:bg-gray-50 transition-all">
                    Browse Programs
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Actions */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-[#171717]/80 backdrop-blur-xl border border-white/10 p-2 rounded-2xl shadow-2xl">
             <button className="p-3 hover:bg-white/10 rounded-xl transition-colors"><RotateCcw className="w-5 h-5 text-white/60" /></button>
             <div className="w-[1px] h-6 bg-white/10 mx-1" />
             <button className="flex items-center gap-2 px-4 py-2 hover:bg-white/10 rounded-xl text-sm font-medium transition-colors">
                <Github className="w-4 h-4" /> View on GitHub
             </button>
             <div className="w-[1px] h-6 bg-white/10 mx-1" />
             <button className="p-3 hover:bg-white/10 rounded-xl transition-colors text-[#10b981]"><Zap className="w-5 h-5" /></button>
          </div>
        </div>
      </main>
    </div>
  )
}
