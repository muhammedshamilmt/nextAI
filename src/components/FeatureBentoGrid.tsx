"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { 
  Sparkles, 
  Activity, 
  Globe, 
  Terminal, 
  Box, 
  Cpu, 
  Zap, 
  GitBranch, 
  Layers, 
  Layout, 
  Share2, 
  Code2 
} from 'lucide-react'
import { BentoCard } from './BentoCard'

export const FeatureBentoGrid = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-7xl mx-auto">
      {/* Large Top Left Card */}
      <BentoCard 
        className="md:col-span-7 min-h-[480px] bg-gradient-to-b from-[#121212] to-[#10b981]/5"
        title="Create scripts and links"
        description="Effortlessly generate and apply scripts to your website or share links with customers."
      >
        <div className="relative h-full flex flex-col items-center justify-center pt-8">
          <div className="absolute top-0 left-0 w-12 h-12 rounded-full bg-[#10b981]/10 flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-[#10b981]" />
          </div>
          <div className="w-full bg-[#0a0a0a] border border-[#262626] rounded-xl overflow-hidden shadow-2xl transform transition-transform duration-500 group-hover:scale-[1.02]">
             <div className="bg-[#121212] border-b border-[#262626] px-3 py-2 flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-red-500/20" />
                <div className="w-2 h-2 rounded-full bg-yellow-500/20" />
                <div className="w-2 h-2 rounded-full bg-green-500/20" />
                <span className="ml-4 text-[10px] text-white/20 font-mono tracking-widest">badge.scss</span>
             </div>
             <div className="p-6 font-mono text-[12px] leading-relaxed text-left">
                <div className="flex gap-4">
                  <div className="text-white/20 select-none text-right w-4">
                    {Array.from({length: 8}).map((_, i) => <div key={i}>{i + 1}</div>)}
                  </div>
                  <div className="flex-1 space-y-1">
                    <div><span className="text-[#10b981]">.badge</span> &#123;</div>
                    <div className="pl-4 text-white/60">--bs-badge-border-radius: <span className="text-[#3b82f6]">0.15rem</span>;</div>
                    <div className="pl-4 text-white/60">--bs-badge-font-weight: <span className="text-[#3b82f6]">500</span>;</div>
                    <div className="pl-4 text-white/60">--bs-badge-padding-x: <span className="text-[#3b82f6]">0.5rem</span>;</div>
                    <div className="pl-4 text-white/60">--bs-badge-padding-y: <span className="text-[#3b82f6]">0.25rem</span>;</div>
                    <div>&#125;</div>
                    <div className="mt-4"><span className="text-[#10b981]">display</span>: <span className="text-[#3b82f6]">inline-flex</span>;</div>
                    <div><span className="text-[#10b981]">align-items</span>: <span className="text-[#3b82f6]">center</span>;</div>
                  </div>
                </div>
             </div>
          </div>
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[80%] bg-[#10b981]/20 backdrop-blur-md border border-[#10b981]/30 rounded-full py-2 px-6 flex items-center justify-between">
            <span className="text-[11px] text-[#10b981] font-medium tracking-tight">Generating script...</span>
            <div className="w-4 h-4 rounded-full border-2 border-[#10b981] border-t-transparent animate-spin" />
          </div>
        </div>
      </BentoCard>

      {/* Success Rate Card */}
      <BentoCard 
        className="md:col-span-5"
        title="Success Rate AI Code"
        description="Effortlessly generate and apply scripts to your website or share links with customers."
      >
        <div className="h-[240px] flex items-center justify-center relative">
          <div className="w-24 h-24 rounded-3xl bg-[#0a0a0a] border border-[#262626] flex items-center justify-center relative z-10 shadow-xl group-hover:border-[#10b981]/40 transition-colors">
             <div className="w-12 h-12 bg-[#10b981] rounded-lg flex items-center justify-center rotate-45">
                <div className="rotate-[-45deg] text-[#0a0a0a]">
                   <Activity className="w-6 h-6" />
                </div>
             </div>
          </div>
          <div className="absolute inset-0 flex items-center justify-center opacity-40">
            <div className="w-48 h-48 border border-[#10b981]/20 rounded-3xl rotate-12 animate-pulse" />
            <div className="w-40 h-40 border border-[#10b981]/10 rounded-3xl -rotate-12" />
          </div>
        </div>
      </BentoCard>

      {/* Integration Card */}
      <BentoCard 
        className="md:col-span-4"
        title="Integrate with existing tools"
        description="Effortlessly generate and apply scripts to your website or share customers."
      >
        <div className="mt-4 space-y-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/30">Similar Code Tools</p>
          <div className="grid grid-cols-2 gap-3">
             {[
               { name: 'HTML 5', icon: Globe },
               { name: 'Phyton', icon: Terminal },
               { name: 'VS Code', icon: Box },
               { name: 'Java', icon: Cpu },
               { name: 'Atom', icon: Zap },
               { name: 'Bitbucket', icon: GitBranch },
               { name: 'PHP PHP', icon: Layers },
               { name: 'WordPress', icon: Layout },
               { name: 'React', icon: Share2 },
               { name: 'Node.js', icon: Zap },
               { name: 'C++', icon: Code2 },
               { name: 'Java', icon: GitBranch },
             ].map((tool, i) => (
               <div key={i} className="flex items-center gap-2 bg-[#0a0a0a] border border-[#262626] rounded-lg px-3 py-2 text-[11px] text-white/60 hover:text-white transition-colors cursor-pointer">
                 <tool.icon className="w-3.5 h-3.5 text-[#10b981]" />
                 {tool.name}
               </div>
             ))}
          </div>
        </div>
      </BentoCard>

      {/* Tree Visualization Card */}
      <BentoCard 
        className="md:col-span-4"
        title="Works with your tools"
        description="Effortlessly generate and apply scripts to your website or share customers."
      >
        <div className="h-[200px] relative flex flex-col justify-center gap-4">
          {[
            { name: 'Visual Studio Code', active: true, offset: 'ml-0' },
            { name: 'Assembly Language', active: false, offset: 'ml-12' },
            { name: 'Visual Basic .NET', active: true, offset: 'ml-4' },
            { name: 'Delphi/Object Pascal', active: false, offset: 'ml-20' },
          ].map((item, i) => (
            <div key={i} className={`flex items-center gap-3 ${item.offset}`}>
              <div className={`w-3 h-3 rounded-full border-2 ${item.active ? 'bg-[#10b981] border-[#10b981]' : 'border-white/10'}`} />
              <div className={`px-4 py-2 rounded-full border text-[12px] font-medium ${item.active ? 'bg-[#10b981]/10 border-[#10b981]/30 text-white' : 'bg-transparent border-white/5 text-white/20'}`}>
                {item.name}
              </div>
            </div>
          ))}
          <div className="absolute left-[5px] top-[40px] bottom-[40px] w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent" />
        </div>
      </BentoCard>

      {/* Graph Card */}
      <BentoCard 
        className="md:col-span-4"
        title="Spot Errors Before they"
        description="Effortlessly generate and apply scripts to your website or share customers."
      >
        <div className="h-[200px] relative flex items-center justify-center">
          <div className="w-full h-full bg-gradient-to-t from-[#10b981]/10 to-transparent absolute bottom-0" />
          <svg className="w-full h-32 text-[#10b981]" viewBox="0 0 400 100">
            <motion.path
              d="M 0 80 Q 50 20 100 70 T 200 30 T 300 60 T 400 10"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
          </svg>
          <div className="absolute top-1/2 left-2/3 -translate-x-1/2 -translate-y-1/2 flex items-center gap-3 bg-[#0a0a0a] border border-[#262626] rounded-xl p-3 shadow-2xl">
            <div className="w-10 h-10 rounded-lg bg-[#262626] flex items-center justify-center">
              <Zap className="w-5 h-5 text-white/40" />
            </div>
            <div>
              <p className="text-[12px] font-bold text-white">Github <span className="text-[10px] font-normal text-white/40 ml-1">v.alpha 4</span></p>
              <p className="text-[10px] text-[#10b981]">+ 120 errors found</p>
            </div>
          </div>
        </div>
      </BentoCard>
    </div>
  )
}
