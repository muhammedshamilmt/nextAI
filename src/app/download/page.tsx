"use client"

import React from 'react'
import { 
  Monitor, 
  Apple, 
  Terminal, 
  Download, 
  ChevronRight,
  Zap,
  Globe,
  Cpu,
  Layers
} from 'lucide-react'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'

const DownloadCard = ({ 
  icon: Icon, 
  title, 
  platform, 
  description, 
  isPrimary = false 
}: { 
  icon: any, 
  title: string, 
  platform: string, 
  description: string, 
  isPrimary?: boolean 
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`relative group rounded-[40px] p-8 flex flex-col h-full transition-all duration-500 ${
        isPrimary 
          ? 'bg-[#10b981] text-black shadow-[0_20px_50px_rgba(16,185,129,0.3)]' 
          : 'bg-[#121212] border border-white/10 text-white hover:border-[#10b981]/30 hover:bg-[#151515]'
      }`}
    >
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 ${
        isPrimary ? 'bg-black/10' : 'bg-white/5 group-hover:bg-[#10b981]/10 group-hover:text-[#10b981] transition-colors'
      }`}>
        <Icon className="w-7 h-7" />
      </div>

      <div className="flex-1">
        <p className={`text-[13px] font-bold uppercase tracking-wider mb-2 ${
          isPrimary ? 'text-black/60' : 'text-white/40'
        }`}>
          {title}
        </p>
        <h3 className="text-3xl font-bold mb-4">{platform}</h3>
        <p className={`text-[14px] leading-relaxed mb-8 ${
          isPrimary ? 'text-black/70 font-medium' : 'text-white/40'
        }`}>
          {description}
        </p>
      </div>

      <button className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all duration-300 ${
        isPrimary 
          ? 'bg-white text-black hover:bg-white/90' 
          : 'bg-white/5 border border-white/10 text-white hover:bg-[#10b981] hover:text-black hover:border-[#10b981]'
      }`}>
        <Download className="w-4 h-4" />
        Download
      </button>
    </motion.div>
  )
}

export default function DownloadPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#10b981]/30 overflow-x-hidden no-scrollbar">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-48 pb-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1200px] h-[600px] bg-gradient-to-b from-[#10b981]/10 to-transparent blur-[120px] pointer-events-none" />
        
        <div className="container mx-auto max-w-5xl text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10b981]/10 border border-[#10b981]/20 text-[#10b981] text-[10px] font-bold tracking-widest uppercase mb-8">
              <Zap className="w-3 h-3 fill-[#10b981]" />
              v1.2.0 is now live
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.1]">
              Code faster with <br />
              <span className="text-[#10b981]">AI-native intelligence</span>
            </h1>
            
            <p className="text-lg md:text-xl text-white/40 max-w-2xl mx-auto mb-12 leading-relaxed">
              Install Orchids on all your devices to stay productive and continue your coding journey anywhere, anytime.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="bg-[#10b981] hover:bg-[#34d399] text-black font-bold h-14 px-10 rounded-2xl flex items-center gap-2 group">
                <Download className="w-5 h-5 transition-transform group-hover:-translate-y-1" />
                Download for Windows
              </Button>
              <div className="text-[11px] text-white/30 font-medium">
                Also available for <span className="text-white/60">macOS</span> and <span className="text-white/60">Linux</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Platforms Grid */}
      <section className="pb-40 px-6 relative">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <DownloadCard 
              icon={Monitor}
              title="Desktop"
              platform="Windows"
              description="Full feature set including local models, GPU acceleration, and deep IDE integration for Windows 10/11."
              isPrimary={true}
            />
            <DownloadCard 
              icon={Apple}
              title="Desktop"
              platform="macOS"
              description="Native Apple Silicon support. Blazing fast performance and optimized battery life for your MacBook."
            />
            <DownloadCard 
              icon={Terminal}
              title="Desktop"
              platform="Linux"
              description="Available via .deb, .rpm, and AppImage. Perfect for your custom development environment."
            />
          </div>

          {/* Secondary Options */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { icon: Globe, title: 'Web Version', desc: 'Use Orchids in your browser without installing anything.' },
              { icon: Cpu, title: 'CLI Tool', desc: 'Powerful command-line interface for headless environments.' },
              { icon: Layers, title: 'Extension', desc: 'Bring Orchids AI to your existing VS Code setup.' },
              { icon: Download, title: 'Beta Builds', desc: 'Get early access to our latest experimental features.' }
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-[32px] bg-white/[0.02] border border-white/5 flex flex-col items-center text-center group hover:border-[#10b981]/20 transition-all cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:text-[#10b981] transition-colors">
                  <item.icon className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold mb-2">{item.title}</h4>
                <p className="text-[11px] text-white/30 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
