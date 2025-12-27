"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { 
  ChevronDown, 
  Terminal, 
  Cpu, 
  Sparkles, 
  Globe, 
  Search,
  Settings,
  User,
  Layout,
  Layers,
  FileCode,
  Zap
} from 'lucide-react'

export const CodeEditor = () => {
  return (
    <div className="relative w-full max-w-[1200px] mx-auto mt-20 group">
      <div className="absolute top-[35%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] aspect-[16/9] opacity-90 pointer-events-none select-none -z-10 overflow-hidden">
        <img 
          src="https://aicdn.picsart.com/0350c051-a549-4fb0-9f22-8ed72ba16e19.png"
          alt="Hero background arch"
          className="w-full h-full object-contain"
        />
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="bg-[#0a0a0a]/80 backdrop-blur-sm border border-[#262626] rounded-xl overflow-hidden code-window-glow relative z-10 code-editor-bg max-w-[900px] mx-auto"
      >
        <div className="bg-[#121212] border-b border-[#262626] px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#ef4444]/20" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]/20" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#10b981]/20" />
            </div>
            <div className="flex gap-2">
              <Layout className="w-4 h-4 text-white/40" />
              <ChevronDown className="w-4 h-4 text-white/40" />
            </div>
            <div className="flex gap-4 ml-4">
              <Search className="w-4 h-4 text-white/40" />
              <Settings className="w-4 h-4 text-white/40" />
            </div>
          </div>
          <div className="bg-[#171717] px-4 py-1.5 rounded-md border border-[#262626] w-64 text-[12px] text-white/40 flex items-center gap-2">
            <Globe className="w-3 h-3" />
            kiro-app.v0.dev
          </div>
          <div className="flex items-center gap-3">
            <Zap className="w-4 h-4 text-white/40" />
            <User className="w-4 h-4 text-white/40" />
          </div>
        </div>

        <div className="flex h-[500px]">
          <div className="w-12 border-r border-[#262626] bg-[#0a0a0a] flex flex-col items-center py-4 gap-6">
            <div className="w-6 h-6 bg-[#10b981]/10 rounded flex items-center justify-center">
              <Terminal className="w-4 h-4 text-[#10b981]" />
            </div>
            <FileCode className="w-4 h-4 text-white/40" />
            <Layers className="w-4 h-4 text-white/40" />
            <Cpu className="w-4 h-4 text-white/40" />
            <Sparkles className="w-4 h-4 text-white/40" />
            <Search className="w-4 h-4 text-white/40" />
          </div>

          <div className="flex-1 flex flex-col">
            <div className="flex border-b border-[#262626] bg-[#121212]">
              {['parse_expenses.py', 'index.html', 'styles.css'].map((file, i) => (
                <div 
                  key={file}
                  className={`px-4 py-2.5 text-[12px] flex items-center gap-2 border-r border-[#262626] ${i === 0 ? 'bg-[#0a0a0a] text-[#10b981] border-t-2 border-t-[#10b981]' : 'text-white/40'}`}
                >
                  <FileCode className="w-3.5 h-3.5" />
                  {file}
                  <span className="ml-2 opacity-50">×</span>
                </div>
              ))}
            </div>
            <div className="p-6 font-mono text-[13px] leading-relaxed overflow-hidden text-left">
              <div className="flex gap-4">
                <div className="text-white/20 select-none text-right w-8">
                  {Array.from({length: 15}).map((_, i) => <div key={i}>{i + 1}</div>)}
                </div>
                <div className="flex-1">
                  <div className="text-[#10b981]">&lt;!DOCTYPE html&gt;</div>
                  <div className="text-[#10b981]">&lt;html lang=&quot;en&quot;&gt;</div>
                  <div className="text-[#10b981]">&lt;head&gt;</div>
                  <div className="pl-4">
                    <div className="text-white/40">&lt;meta charset=&quot;UTF-8&quot;&gt;</div>
                    <div className="text-white/40">&lt;meta name=&quot;viewport&quot; content=&quot;...&quot;&gt;</div>
                    <div className="text-white/40">&lt;title&gt;Image Upload&lt;/title&gt;</div>
                    <div className="text-[#10b981]">&lt;style&gt;</div>
                    <div className="pl-4">
                      <div className="text-[#3b82f6]">#preview &#123;</div>
                      <div className="pl-4 text-white/60">
                        max-width: 300px;<br/>
                        margin-top: 20px;<br/>
                        display: none;
                      </div>
                      <div className="text-[#3b82f6]">&#125;</div>
                    </div>
                    <div className="text-[#10b981]">&lt;/style&gt;</div>
                  </div>
                  <div className="text-[#10b981]">&lt;/head&gt;</div>
                  <div className="text-[#10b981]">&lt;body&gt;</div>
                  <div className="pl-4">
                    <div className="text-white/60">&lt;h1&gt;Upload an Image&lt;/h1&gt;</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-auto border-t border-[#262626] p-4 bg-[#121212]/50 flex items-center justify-between">
              <div className="text-[12px] text-white/40 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#10b981]" />
                Kiro AI is active and ready to help
              </div>
              <div className="flex gap-2">
                <div className="bg-[#171717] px-3 py-1 rounded text-[11px] border border-[#262626] text-white/60">Python</div>
                <div className="bg-[#171717] px-3 py-1 rounded text-[11px] border border-[#262626] text-white/60">UTF-8</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

    </div>
  )
}
