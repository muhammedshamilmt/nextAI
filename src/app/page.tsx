"use client"

import React, { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion'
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
  Zap,
  Activity,
  Box,
  Share2,
  GitBranch,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  MapPin,
  Mail,
  Phone
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { Testimonial } from '@/components/Testimonial'
import { FAQ } from '@/components/FAQ'
import { FinalCTA } from '@/components/FinalCTA'
import { LogoMarquee } from '@/components/LogoMarquee'
import { FloatingPrompt } from '@/components/FloatingPrompt'

const CodeEditor = () => {
  const [activeTab, setActiveTab] = useState('Index.tsx')
  const tabs = ['Navbar.tsx', 'HeroSection.tsx', 'Index.tsx', 'Footer.tsx']
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 1 }}
      className="max-w-[1000px] mx-auto mt-20 relative group"
    >
      <div className="absolute -inset-1 bg-gradient-to-r from-[#10b981]/20 via-[#10b981]/10 to-[#10b981]/20 rounded-2xl blur-2xl opacity-50 group-hover:opacity-100 transition duration-1000" />
      <div className="relative bg-[#0d0d0d] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-[#0f0f0f]">
          <div className="flex items-center gap-6">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/30" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/30" />
              <div className="w-3 h-3 rounded-full bg-[#10b981]/20 border border-[#10b981]/30" />
            </div>
            <div className="flex items-center gap-4 ml-4">
              {tabs.map(tab => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`text-[12px] font-medium transition-colors ${activeTab === tab ? 'text-[#10b981]' : 'text-white/30 hover:text-white/60'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3">
             <div className="flex items-center gap-2 bg-white/5 px-2 py-1 rounded text-[10px] text-white/40">
                <Terminal className="w-3 h-3" />
                <span>bash</span>
             </div>
             <Button variant="ghost" size="icon" className="w-6 h-6 text-white/40"><Settings className="w-3.5 h-3.5" /></Button>
          </div>
        </div>

        {/* Editor Body */}
        <div className="flex h-[450px]">
          {/* Sidebar */}
          <div className="w-48 border-r border-white/5 bg-[#0a0a0a] p-4 hidden md:block">
            <div className="text-[10px] font-bold text-white/20 uppercase tracking-widest mb-4">Files</div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[12px] text-[#10b981]"><FileCode className="w-3.5 h-3.5" /> src</div>
              <div className="flex items-center gap-2 text-[12px] text-white/40 pl-4 hover:text-white cursor-pointer"><Layout className="w-3.5 h-3.5" /> components</div>
              <div className="flex items-center gap-2 text-[12px] text-white/60 pl-4 bg-[#10b981]/10 py-1 px-2 rounded -mx-2"><FileCode className="w-3.5 h-3.5 text-[#10b981]" /> Index.tsx</div>
              <div className="flex items-center gap-2 text-[12px] text-white/40 pl-4 hover:text-white cursor-pointer"><FileCode className="w-3.5 h-3.5" /> App.tsx</div>
            </div>
          </div>

          {/* Code */}
          <div className="flex-1 bg-[#0d0d0d] p-6 font-mono text-[13px] leading-relaxed overflow-y-auto">
            <div className="flex gap-4">
              <div className="text-white/10 select-none text-right w-4">
                {Array.from({length: 15}).map((_, i) => <div key={i}>{i + 1}</div>)}
              </div>
              <div className="text-white/80">
                <div className="text-[#10b981]"><span className="text-purple-400">import</span> Navbar <span className="text-purple-400">from</span> <span className="text-orange-300">"@/components/Navbar"</span>;</div>
                <div className="text-[#10b981]"><span className="text-purple-400">import</span> HeroSection <span className="text-purple-400">from</span> <span className="text-orange-300">"@/components/HeroSection"</span>;</div>
                <div className="mt-4"><span className="text-purple-400">const</span> Index = () =&gt; {"{"}</div>
                <div className="ml-4"><span className="text-purple-400">return</span> (</div>
                <div className="ml-8 text-blue-300">&lt;<span className="text-red-400">div</span> className=<span className="text-orange-300">"min-h-screen bg-background"</span>&gt;</div>
                <div className="ml-12 text-blue-300">&lt;<span className="text-yellow-400">Navbar</span> /&gt;</div>
                <div className="ml-12 text-blue-300">&lt;<span className="text-yellow-400">HeroSection</span> /&gt;</div>
                <div className="ml-12 text-blue-300">&lt;<span className="text-yellow-400">Footer</span> /&gt;</div>
                <div className="ml-8 text-blue-300">&lt;/<span className="text-red-400">div</span>&gt;</div>
                <div className="ml-4">);</div>
                <div>{"}"};</div>
                <div className="mt-4"><span className="text-purple-400">export default</span> Index;</div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 py-2 border-t border-white/5 bg-[#0f0f0f] flex items-center justify-between text-[10px] text-white/30">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5"><GitBranch className="w-3 h-3" /> main</div>
            <div className="flex items-center gap-1.5"><Activity className="w-3 h-3 text-[#10b981]" /> No vulnerabilities</div>
          </div>
          <div className="flex items-center gap-4">
            <div>UTF-8</div>
            <div className="text-[#10b981] font-bold">TypeScript JSX</div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

const FeatureBentoGrid = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-40">
    <div className="md:col-span-2 p-8 bg-white/5 border border-white/10 rounded-3xl group hover:border-[#10b981]/30 transition-all">
      <Zap className="w-8 h-8 text-[#10b981] mb-6" />
      <h3 className="text-2xl font-bold mb-4">Lightning Fast Generation</h3>
      <p className="text-white/40 leading-relaxed max-w-md">Go from idea to production-ready code in seconds. Our AI understands your intent and generates clean, modern React code.</p>
    </div>
    <div className="p-8 bg-[#10b981]/5 border border-[#10b981]/20 rounded-3xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#10b981]/10 blur-2xl rounded-full" />
      <ShieldCheck className="w-8 h-8 text-[#10b981] mb-6" />
      <h3 className="text-xl font-bold mb-4">Enterprise Grade</h3>
      <p className="text-white/40 text-sm leading-relaxed">Secure, scalable, and built for teams that move fast without breaking things.</p>
    </div>
  </div>
)

const CaseStudy = () => (
  <div className="mb-40 py-20 border-y border-white/5 flex flex-col md:flex-row items-center gap-20">
    <div className="flex-1 space-y-8">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10b981]/10 border border-[#10b981]/20 text-[10px] font-bold text-[#10b981] uppercase tracking-wider">Case Study</div>
      <h2 className="text-4xl font-bold leading-tight">How Linear built their 2025 roadmap site with NextAi.</h2>
      <p className="text-white/40 text-lg leading-relaxed">"NextAi allowed our design team to iterate on complex UI patterns directly in the browser, saving us weeks of development time."</p>
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-bold">L</div>
        <div>
          <div className="font-bold">Karri Saarinen</div>
          <div className="text-sm text-white/40">CEO, Linear</div>
        </div>
      </div>
    </div>
    <div className="flex-1 w-full aspect-square bg-[#121212] border border-white/10 rounded-3xl relative overflow-hidden flex items-center justify-center group">
       <div className="absolute inset-0 bg-gradient-to-br from-[#10b981]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
       <Code2 className="w-20 h-20 text-[#10b981]/20 group-hover:scale-110 transition-transform duration-500" />
    </div>
  </div>
)

const FeatureShowcase = () => (
  <div className="space-y-40 mb-40">
    {[
      { 
        title: "Intelligent Autocomplete", 
        desc: "Context-aware suggestions that understand your entire codebase.",
        icon: Cpu,
        img: <Terminal className="w-12 h-12 text-[#10b981]" />
      },
      { 
        title: "Vibe Coding", 
        desc: "Build by describing what you want, let the AI handle the implementation details.",
        icon: Sparkles,
        img: <Layers className="w-12 h-12 text-purple-400" />
      }
    ].map((f, i) => (
      <div key={i} className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-20`}>
        <div className="flex-1 space-y-6">
          <f.icon className="w-10 h-10 text-[#10b981]" />
          <h3 className="text-3xl font-bold">{f.title}</h3>
          <p className="text-white/40 text-lg leading-relaxed">{f.desc}</p>
          <Button variant="ghost" className="group text-[#10b981] hover:text-[#10b981] hover:bg-[#10b981]/5 px-0">
            Learn more <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
        <div className="flex-1 w-full aspect-video bg-white/5 border border-white/10 rounded-3xl flex items-center justify-center">
           {f.img}
        </div>
      </div>
    ))}
  </div>
)

const PricingSection = () => (
  <div className="text-center mb-40">
    <h2 className="text-4xl font-bold mb-6">Simple, transparent pricing.</h2>
    <p className="text-white/40 mb-12">Start for free, upgrade as you grow.</p>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
      {[
        { name: "Free", price: "0", features: ["500k tokens", "Basic support"] },
        { name: "Pro", price: "25", features: ["2M tokens", "Priority support", "Custom domains"], popular: true },
        { name: "Enterprise", price: "99", features: ["Unlimited tokens", "24/7 support", "SLA"] }
      ].map((p, i) => (
        <div key={i} className={`p-8 rounded-3xl border ${p.popular ? 'border-[#10b981] bg-[#10b981]/5' : 'border-white/10 bg-white/5'} text-left relative`}>
          {p.popular && <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#10b981] text-black text-[10px] font-bold px-4 py-1 rounded-full uppercase">Popular</div>}
          <h3 className="text-xl font-bold mb-2">{p.name}</h3>
          <div className="text-3xl font-bold mb-6">${p.price}<span className="text-sm font-normal text-white/40">/mo</span></div>
          <ul className="space-y-4 mb-8">
            {p.features.map(f => (
              <li key={f} className="flex items-center gap-3 text-sm text-white/60">
                <CheckCircle2 className="w-4 h-4 text-[#10b981]" /> {f}
              </li>
            ))}
          </ul>
          <Button className={`w-full ${p.popular ? 'bg-[#10b981] hover:bg-[#10b981]/90 text-black' : 'bg-white/10 hover:bg-white/20'}`}>Get Started</Button>
        </div>
      ))}
    </div>
  </div>
)

const IntegrationsSection = () => (
  <div className="text-center">
    <h2 className="text-2xl font-bold mb-12 text-white/40">Trusted by modern engineering teams</h2>
    <div className="flex flex-wrap justify-center gap-12 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
       <div className="flex items-center gap-2 font-bold text-xl"><Box className="w-6 h-6" /> Vercel</div>
       <div className="flex items-center gap-2 font-bold text-xl"><Share2 className="w-6 h-6" /> Supabase</div>
       <div className="flex items-center gap-2 font-bold text-xl"><Activity className="w-6 h-6" /> Linear</div>
       <div className="flex items-center gap-2 font-bold text-xl"><Code2 className="w-6 h-6" /> GitHub</div>
    </div>
  </div>
)

export default function Page() {


  const containerRef = useRef<HTMLDivElement>(null)
  
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#10b981]/30 overflow-x-hidden">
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

      {/* New Bento Grid Section */}
      <section className="py-40 relative px-6 overflow-hidden">
        <div className="container mx-auto">
          <FeatureBentoGrid />
          <CaseStudy />
          <FeatureShowcase />
          <PricingSection />
          <IntegrationsSection />
        </div>

        {/* Background Decorative Elements */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-[#10b981]/5 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#10b981]/5 rounded-full blur-[150px] -z-10" />
      </section>

      <Testimonial />
      <FAQ />
      <FinalCTA />
      <FloatingPrompt />
      <Footer />
    </main>
  )
}
