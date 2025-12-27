"use client"

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  ChevronDown, 
  Terminal, 
  Code2, 
  Cpu, 
  Sparkles, 
  Globe, 
  ArrowRight,
  Search,
  Settings,
  User,
  Layout,
  Layers,
  FileCode,
  Zap
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const TopBanner = () => (
  <div className="w-full bg-[#10b981] py-2 text-center relative overflow-hidden">
    <motion.p 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-[12px] font-bold text-[#0a0a0a] flex items-center justify-center gap-2 tracking-tight"
    >
      Autometa 2.0 is here. The most popular Code Generator just got even better!
    </motion.p>
  </div>
)

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-8 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#0a0a0a]/80 backdrop-blur-md border-b border-[#262626] py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between max-w-7xl">
        <div className="flex items-center gap-12">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 flex items-center justify-center">
              <div className="w-6 h-6 border-2 border-white rounded-full flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full" />
              </div>
            </div>
            <span className="text-2xl font-bold tracking-tighter text-white">NextAi</span>
          </div>

          <div className="hidden lg:flex items-center gap-8">
            {['Home', 'Pricing', 'Integration', 'Contact Us'].map((item) => (
              <a 
                key={item} 
                href="#" 
                className="text-[14px] font-medium text-white/90 hover:text-white transition-colors flex items-center gap-1"
              >
                {item}
                {['Home', 'Integration'].includes(item) && <ChevronDown className="w-4 h-4 opacity-50" />}
              </a>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 text-[14px] font-medium text-white/90 cursor-pointer hover:text-white">
            <Globe className="w-4 h-4 opacity-50" />
            <span>EN</span>
            <ChevronDown className="w-4 h-4 opacity-50" />
          </div>
          <a href="#" className="text-[14px] font-medium text-white/90 hover:text-white">Login</a>
          <button className="border border-white/20 text-white text-[14px] font-medium px-5 py-2 rounded-md hover:bg-white/5 transition-all">
            Sign up now
          </button>
        </div>
      </div>
    </nav>
  )
}

const CodeEditor = () => {
  return (
    <div className="relative w-full max-w-[900px] mx-auto mt-20 group">
      {/* Background Arch & Glow */}
      <div className="hero-arch" />
      <div className="hero-arch-dots hidden md:block">
        {[...Array(11)].map((_, i) => (
          <div 
            key={i} 
            className="arch-dot" 
            style={{ 
              left: `${10 + i * 8}%`, 
              top: `${Math.sin((i / 10) * Math.PI) * -15 + 100}%`,
              opacity: 0.3 + Math.sin((i / 10) * Math.PI) * 0.7
            }} 
          />
        ))}
      </div>
      <div className="hero-glow" />
      
      {/* Light Trails */}
      <div className="light-trail left-[-150px] top-[10%] rotate-[45deg] hidden lg:block" />
      <div className="light-trail right-[-150px] top-[10%] rotate-[-45deg] hidden lg:block" />
      <div className="light-trail left-[-250px] top-[40%] rotate-[90deg] opacity-50 hidden lg:block" />
      <div className="light-trail right-[-250px] top-[40%] rotate-[-90deg] opacity-50 hidden lg:block" />
      
      {/* Editor Frame */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="bg-[#0a0a0a] border border-[#262626] rounded-xl overflow-hidden code-window-glow relative z-10 code-editor-bg"
      >
        {/* Title Bar */}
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
          {/* Sidebar */}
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

          {/* Code Content */}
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
            <div className="p-6 font-mono text-[13px] leading-relaxed overflow-hidden">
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

      {/* Floating Prompt Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[90%] md:w-[600px] z-20"
      >
        <div className="bg-[#121212]/90 backdrop-blur-xl border border-[#262626] rounded-xl p-4 flex items-center justify-between shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#10b981]/20 flex items-center justify-center">
              <Terminal className="w-5 h-5 text-[#10b981]" />
            </div>
            <div>
              <p className="text-[13px] text-white font-medium">Cost-effective solution to generate text in seconds</p>
              <p className="text-[11px] text-white/40">and increasing your conversion rate.</p>
            </div>
          </div>
          <Button className="bg-[#10b981] hover:bg-[#10b981]/90 text-[#0a0a0a] font-bold px-6 py-5 rounded-lg flex items-center gap-2">
            Get started now
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </motion.div>
    </div>
  )
}

const LogoSection = () => {
  return (
    <div className="mt-32 w-full max-w-6xl mx-auto px-6">
      <div className="flex flex-wrap items-center justify-center gap-12 md:gap-20 opacity-40 grayscale brightness-200">
        {['Adobe', 'Mercedes-Benz', 'NETFLIX', 'Discord', 'Canva', 'Wish', 'Forbes'].map((logo) => (
          <span key={logo} className="text-xl font-bold text-white tracking-tight">{logo}</span>
        ))}
      </div>
    </div>
  )
}

export default function Page() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#10b981]/30 overflow-x-hidden">
      <TopBanner />
      <Navbar />
      
      {/* Hero Section */}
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
            className="text-5xl md:text-[68px] font-light tracking-tight max-w-[900px] mx-auto mb-10 leading-[1.1] text-white"
          >
            The world&apos;s most widely adopted <br />
            <span className="text-[#10b981]">
              AI developer tool.
            </span>
          </motion.h1>

          <CodeEditor />
          <LogoSection />
        </div>
      </section>

      {/* Features Section - Extra content to make it a full landing page */}
      <section className="py-32 relative bg-[#0d0d0d]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Intelligent Autocomplete', desc: 'Context-aware suggestions that understand your codebase.', icon: Code2 },
              { title: 'Natural Language to Code', desc: 'Describe what you want and watch it appear instantly.', icon: Sparkles },
              { title: 'Real-time Collaboration', desc: 'Pair program with AI or your team seamlessly.', icon: Layers },
            ].map((feature, i) => (
              <motion.div 
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-[#121212] border border-[#262626] hover:border-[#10b981]/30 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#10b981]/10 flex items-center justify-center mb-6 group-hover:bg-[#10b981]/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-[#10b981]" />
                </div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-white/60 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
