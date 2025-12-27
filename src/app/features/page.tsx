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
  Phone,
  Rocket,
  Lock,
  MessageSquare,
  BarChart3
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-5xl px-4 pointer-events-none">
      <div className={`pointer-events-auto flex items-center justify-between bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/10 rounded-full px-6 py-2 transition-all duration-300 ${scrolled ? 'shadow-[0_0_30px_rgba(0,0,0,0.5)]' : ''}`}>
        <div className="flex items-center gap-10">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 flex items-center justify-center relative">
              <div className="absolute inset-0 bg-[#10b981]/20 blur-md rounded-full" />
              <Zap className="w-5 h-5 text-[#10b981] fill-[#10b981] relative z-10" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">Autonity</span>
          </Link>

          <div className="hidden lg:flex items-center gap-6">
            {[
              { name: 'Features', href: '/features' },
              { name: 'Integrations', href: '#' },
              { name: 'About', href: '#' },
              { name: 'Docs', href: '#' },
              { name: 'Pricing', href: '#' }
            ].map((item) => (
              <Link 
                key={item.name} 
                href={item.href} 
                className={`text-[13px] font-medium transition-colors ${item.href === '/features' ? 'text-[#10b981]' : 'text-white/60 hover:text-white'}`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-6">
          <a href="#" className="text-[13px] font-medium text-white/60 hover:text-white">Log in</a>
          <button className="bg-[#1a1a1a] border border-white/10 text-white text-[13px] font-bold px-6 py-2.5 rounded-full hover:bg-[#222] transition-all relative group overflow-hidden">
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="relative z-10">Get Started</span>
          </button>
        </div>
      </div>
    </nav>
  )
}

const BentoCard = ({ children, className, title, description, badge }: { children?: React.ReactNode, className?: string, title?: string, description?: string, badge?: string }) => {
  const cardRef = useRef<HTMLDivElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <motion.div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`relative group bg-[#121212] border border-white/[0.08] rounded-[2.5rem] overflow-hidden p-8 flex flex-col transition-all duration-500 hover:border-[#10b981]/40 ${className}`}
      style={{
        '--mouse-x': `${mousePosition.x}px`,
        '--mouse-y': `${mousePosition.y}px`,
      } as any}
    >
      <div 
        className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(16, 185, 129, 0.06), transparent 40%)`
        }}
      />
      
      <div className="relative z-10 flex-1">
        {children}
      </div>
      
      {(title || description) && (
        <div className="relative z-10 mt-8">
          {badge && (
            <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#10b981]/10 text-[#10b981] mb-4 border border-[#10b981]/20">
              {badge}
            </div>
          )}
          {title && <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">{title}</h3>}
          {description && <p className="text-white/40 text-[15px] leading-relaxed font-medium">{description}</p>}
        </div>
      )}
    </motion.div>
  )
}

const FeatureBentoGrid = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-7xl mx-auto">
      {/* Large Top Left Card */}
      <BentoCard 
        className="md:col-span-7 min-h-[520px] bg-gradient-to-br from-[#121212] via-[#121212] to-[#10b981]/10"
        title="AI-Powered Script Generation"
        description="Leverage advanced neural networks to generate production-ready scripts in seconds. Optimized for performance and readability."
        badge="CORE ENGINE"
      >
        <div className="relative h-full flex flex-col items-center justify-center pt-8">
          <div className="absolute top-0 left-0 w-14 h-14 rounded-2xl bg-[#10b981]/10 flex items-center justify-center border border-[#10b981]/20">
            <Sparkles className="w-7 h-7 text-[#10b981]" />
          </div>
          <div className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] transform transition-transform duration-700 group-hover:scale-[1.03] group-hover:-rotate-1">
             <div className="bg-[#1a1a1a] border-b border-white/5 px-4 py-3 flex items-center justify-between">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/40" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/40" />
                  <div className="w-3 h-3 rounded-full bg-green-500/40" />
                </div>
                <span className="text-[10px] text-white/30 font-mono uppercase tracking-[0.2em]">Deployment Pipeline</span>
             </div>
             <div className="p-8 font-mono text-[13px] leading-relaxed text-left">
                <div className="flex gap-6">
                  <div className="text-white/10 select-none text-right w-4">
                    {Array.from({length: 6}).map((_, i) => <div key={i}>{i + 1}</div>)}
                  </div>
                  <div className="flex-1 space-y-2">
                    <div><span className="text-[#10b981]">async function</span> <span className="text-[#3b82f6]">deployAgent</span>() &#123;</div>
                    <div className="pl-4 text-white/40"><span className="text-purple-400">const</span> cluster = <span className="text-purple-400">await</span> ai.provision();</div>
                    <div className="pl-4 text-white/40"><span className="text-purple-400">return</span> cluster.initialize(&#123;</div>
                    <div className="pl-8 text-white/40">autoscale: <span className="text-[#3b82f6]">true</span>,</div>
                    <div className="pl-8 text-[#10b981] animate-pulse">region: "us-east-1"</div>
                    <div className="pl-4 text-white/40">&#125;);</div>
                    <div>&#125;</div>
                  </div>
                </div>
             </div>
          </div>
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[85%] bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl py-4 px-8 flex items-center justify-between shadow-2xl">
            <div className="flex items-center gap-4">
              <div className="w-2 h-2 rounded-full bg-[#10b981] animate-ping" />
              <span className="text-[12px] text-white font-medium tracking-tight">Synthesizing architecture...</span>
            </div>
            <div className="flex gap-1">
              {[1, 2, 3].map(i => (
                <motion.div 
                  key={i}
                  animate={{ height: [4, 12, 4] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                  className="w-1 bg-[#10b981] rounded-full"
                />
              ))}
            </div>
          </div>
        </div>
      </BentoCard>

      {/* Real-time Analysis Card */}
      <BentoCard 
        className="md:col-span-5"
        title="Real-time Code Health"
        description="Monitor your code's performance and security in real-time as you type."
        badge="LIVE MONITOR"
      >
        <div className="h-[280px] flex items-center justify-center relative">
          <div className="w-32 h-32 rounded-[2.5rem] bg-[#1a1a1a] border border-white/10 flex items-center justify-center relative z-10 shadow-2xl group-hover:border-[#10b981]/50 transition-all duration-500 group-hover:scale-110">
             <div className="w-16 h-16 bg-[#10b981] rounded-2xl flex items-center justify-center rotate-45 shadow-[0_0_40px_rgba(16,185,129,0.3)]">
                <div className="rotate-[-45deg] text-black">
                   <Activity className="w-8 h-8" />
                </div>
             </div>
          </div>
          
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-56 h-56 border-2 border-dashed border-[#10b981]/10 rounded-full" 
            />
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="w-44 h-44 border border-[#10b981]/5 rounded-full" 
            />
          </div>

          <div className="absolute bottom-4 right-4 bg-[#10b981]/10 border border-[#10b981]/20 rounded-xl p-3 backdrop-blur-md">
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#10b981]" />
                <span className="text-[10px] font-bold text-[#10b981]">99.9% UPTIME</span>
             </div>
          </div>
        </div>
      </BentoCard>

      {/* Cloud Integration Card */}
      <BentoCard 
        className="md:col-span-4"
        title="Seamless Ecosystem"
        description="Integrate with your favorite tools and cloud providers out of the box."
      >
        <div className="mt-6 grid grid-cols-2 gap-4">
           {[
             { name: 'GitHub', icon: GitBranch, color: 'text-white' },
             { name: 'Vercel', icon: Box, color: 'text-white' },
             { name: 'AWS', icon: Globe, color: 'text-[#FF9900]' },
             { name: 'Azure', icon: Cpu, color: 'text-[#0089D6]' },
             { name: 'Docker', icon: Layers, color: 'text-[#2496ED]' },
             { name: 'K8s', icon: Layout, color: 'text-[#326CE5]' },
           ].map((tool, i) => (
             <motion.div 
               key={i} 
               whileHover={{ y: -5 }}
               className="flex items-center gap-3 bg-[#1a1a1a] border border-white/5 rounded-2xl p-4 text-[12px] text-white/70 hover:text-white hover:border-[#10b981]/30 transition-all cursor-pointer group/item shadow-lg"
             >
               <tool.icon className={`w-5 h-5 ${tool.color} transition-transform group-hover/item:scale-110`} />
               <span className="font-bold">{tool.name}</span>
             </motion.div>
           ))}
        </div>
      </BentoCard>

      {/* Smart Suggestions Card */}
      <BentoCard 
        className="md:col-span-4"
        title="Contextual Insights"
        description="AI that understands your project's unique architecture and coding patterns."
      >
        <div className="h-[220px] relative flex flex-col justify-center gap-5">
          {[
            { name: 'Dependency Mapping', active: true, progress: 100 },
            { name: 'Refactoring Engine', active: true, progress: 65 },
            { name: 'Security Audit', active: false, progress: 0 },
          ].map((item, i) => (
            <div key={i} className="space-y-2">
              <div className="flex justify-between items-center px-2">
                <span className={`text-[12px] font-bold ${item.active ? 'text-white' : 'text-white/20'}`}>{item.name}</span>
                <span className="text-[10px] font-mono text-[#10b981]">{item.progress}%</span>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${item.progress}%` }}
                  transition={{ duration: 1, delay: i * 0.2 }}
                  className={`h-full rounded-full ${item.active ? 'bg-[#10b981]' : 'bg-white/10'}`} 
                />
              </div>
            </div>
          ))}
        </div>
      </BentoCard>

      {/* Error Prevention Card */}
      <BentoCard 
        className="md:col-span-4 bg-gradient-to-tr from-[#121212] via-[#121212] to-[#3b82f6]/10"
        title="Predictive Debugging"
        description="Catch potential bugs and bottlenecks before they hit production environments."
      >
        <div className="h-[220px] relative flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 opacity-20">
             <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:20px_20px]" />
          </div>
          
          <div className="relative z-10 bg-[#0a0a0a] border border-white/10 rounded-2xl p-5 shadow-2xl flex items-center gap-4 group-hover:border-[#3b82f6]/50 transition-colors">
            <div className="w-14 h-14 rounded-xl bg-[#3b82f6]/10 flex items-center justify-center">
              <ShieldCheck className="w-8 h-8 text-[#3b82f6]" />
            </div>
            <div>
              <p className="text-sm font-bold text-white mb-1">Safety Check</p>
              <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
                 <p className="text-[11px] text-[#10b981] font-bold uppercase tracking-widest">Verified</p>
              </div>
            </div>
          </div>

          <motion.div 
            animate={{ 
              x: [-100, 300],
              opacity: [0, 1, 0]
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 left-0 w-32 h-1 bg-gradient-to-r from-transparent via-[#3b82f6] to-transparent blur-sm"
          />
        </div>
      </BentoCard>
    </div>
  )
}

const DetailedFeatures = () => {
  const details = [
    {
      title: "Intelligent Autocomplete",
      description: "Our AI doesn't just suggest the next word; it predicts entire blocks of code based on your intent. It learns from your codebase to provide suggestions that actually make sense in your specific context.",
      icon: Rocket,
      benefits: ["Context-aware logic", "Framework-specific syntax", "Project-wide consistency"],
      illustration: (
        <div className="relative w-full h-[300px] bg-[#0a0a0a] rounded-3xl border border-[#262626] overflow-hidden p-6 font-mono text-sm">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-red-500/20" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
            <div className="w-3 h-3 rounded-full bg-green-500/20" />
          </div>
          <div className="space-y-2">
            <div className="flex gap-4">
              <span className="text-white/20">01</span>
              <span className="text-purple-400">export function</span> <span className="text-[#3b82f6]">useUser</span>() &#123;
            </div>
            <div className="flex gap-4">
              <span className="text-white/20">02</span>
              <span className="pl-4 text-purple-400">const</span> context = <span className="text-[#3b82f6]">useContext</span>(UserContext);
            </div>
            <div className="flex gap-4 relative">
              <span className="text-white/20">03</span>
              <span className="pl-4 text-white/40 italic flex items-center gap-2">
                if (!context) &#123; throw new Error("useUser must be used within Provider"); &#125;
                <motion.span 
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="w-1.5 h-4 bg-[#10b981]" 
                />
              </span>
              <div className="absolute top-6 left-8 bg-[#10b981] text-black text-[10px] font-bold px-2 py-0.5 rounded-full shadow-[0_0_20px_rgba(16,185,129,0.5)]">AI SUGGESTION</div>
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#10b981]/10 to-transparent" />
        </div>
      )
    },
    {
      title: "Security Shield",
      description: "Every line of code generated or written is scanned against a database of known vulnerabilities. We ensure your secrets are never committed and your logic is robust against common attack vectors.",
      icon: ShieldCheck,
      benefits: ["Secret detection", "XSS prevention", "SQL injection guard"],
      illustration: (
        <div className="relative w-full h-[300px] flex items-center justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-[#10b981]/20 blur-[60px] rounded-full" />
            <div className="relative w-40 h-40 rounded-full border-2 border-dashed border-[#10b981]/30 flex items-center justify-center animate-[spin_20s_linear_infinite]">
              <div className="w-4 h-4 bg-[#10b981] rounded-full absolute -top-2 left-1/2 -translate-x-1/2" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 bg-[#121212] border border-[#262626] rounded-3xl flex items-center justify-center shadow-2xl">
                <Lock className="w-10 h-10 text-[#10b981]" />
              </div>
            </div>
            <div className="absolute -right-8 top-0 bg-[#0a0a0a] border border-[#10b981]/50 rounded-lg p-3 shadow-xl">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-[#10b981]" />
                <span className="text-[10px] font-bold">SCANNING</span>
              </div>
              <div className="w-20 h-1 bg-[#262626] rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="h-full bg-[#10b981]" 
                />
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Performance Analytics",
      description: "Visualize how your code changes impact bundle size, runtime performance, and user experience with deep-dive analytics integrated into your workflow.",
      icon: BarChart3,
      benefits: ["Bundle size tracking", "Runtime profiling", "Memory leak detection"],
      illustration: (
        <div className="relative w-full h-[300px] bg-[#121212] border border-[#262626] rounded-3xl overflow-hidden p-6">
          <div className="flex justify-between items-end h-full gap-2">
            {[40, 70, 45, 90, 65, 80, 55, 95, 75, 85].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                whileInView={{ height: `${h}%` }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex-1 bg-gradient-to-t from-[#10b981] to-[#10b981]/40 rounded-t-lg relative group"
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#10b981] text-black text-[9px] font-bold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                  {h}ms
                </div>
              </motion.div>
            ))}
          </div>
          <div className="absolute top-6 left-6 flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#10b981]" />
            <span className="text-[12px] font-bold text-white/60 uppercase tracking-widest">Runtime Latency</span>
          </div>
        </div>
      )
    }
  ]

  return (
    <div className="mt-40 space-y-40 max-w-7xl mx-auto px-6">
      {details.map((detail, i) => (
        <div key={i} className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-24 ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
          <div className="flex-1 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-14 h-14 rounded-2xl bg-[#10b981]/10 flex items-center justify-center"
            >
              <detail.icon className="w-7 h-7 text-[#10b981]" />
            </motion.div>
            <div className="space-y-4">
              <motion.h3 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold text-white"
              >
                {detail.title}
              </motion.h3>
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-white/50 text-lg leading-relaxed max-w-xl"
              >
                {detail.description}
              </motion.p>
            </div>
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {detail.benefits.map((benefit, j) => (
                <div key={j} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#10b981]/20 flex items-center justify-center">
                    <CheckCircle2 className="w-3 h-3 text-[#10b981]" />
                  </div>
                  <span className="text-sm text-white/70 font-medium">{benefit}</span>
                </div>
              ))}
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Button variant="ghost" className="text-[#10b981] hover:text-[#10b981] hover:bg-[#10b981]/5 px-0 group">
                Learn more about this feature
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: i % 2 === 0 ? 2 : -2 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            className="flex-1 w-full"
          >
            {detail.illustration}
          </motion.div>
        </div>
      ))}
    </div>
  )
}

const Footer = () => {
  return (
    <footer className="relative bg-[#101010] pt-24 pb-12 px-6 md:px-20 rounded-t-[60px] md:rounded-t-[80px] overflow-hidden mt-40">
      <div className="absolute top-0 right-20 w-64 h-64 bg-[#10b981]/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
          <div className="space-y-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 flex items-center justify-center">
                <div className="w-6 h-6 border-2 border-[#10b981] rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-[#10b981] rounded-full" />
                </div>
              </div>
              <span className="text-2xl font-bold tracking-tighter text-white">Autonity</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-[240px]">
              NextAi enables developers and teams to build high-quality applications faster with AI power.
            </p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-[#10b981]/10 border border-[#10b981]/20 flex items-center justify-center text-[#10b981] hover:bg-[#10b981] hover:text-[#0a0a0a] transition-all duration-300">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold mb-8 text-sm uppercase tracking-widest">Product</h3>
            <ul className="space-y-4">
              {['Features', 'Integrations', 'Pricing', 'Documentation'].map((link) => (
                <li key={link}><a href="#" className="text-white/50 hover:text-[#10b981] transition-colors text-sm">{link}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-8 text-sm uppercase tracking-widest">Company</h3>
            <ul className="space-y-4">
              {['About us', 'Careers', 'Blog', 'Contact'].map((link) => (
                <li key={link}><a href="#" className="text-white/50 hover:text-[#10b981] transition-colors text-sm">{link}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-8 text-sm uppercase tracking-widest">Newsletter</h3>
            <p className="text-white/50 text-sm mb-6">Get the latest updates and AI coding tips.</p>
            <div className="flex gap-2">
              <input type="text" placeholder="Email" className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-[#10b981]/50 flex-1" />
              <button className="bg-[#10b981] text-black font-bold px-4 py-2 rounded-xl text-sm hover:bg-[#34d399] transition-all">Join</button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/40 text-[12px]">Copyright © 2025 Autonity. All rights reserved.</p>
          <div className="flex gap-8">
            {['Terms Of Use', 'Privacy Policy'].map((item) => (
              <a key={item} href="#" className="text-white/40 hover:text-[#10b981] transition-colors text-[12px]">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#10b981]/30 overflow-x-hidden">
      <Navbar />
      
      <section className="pt-40 pb-20 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-[#10b981]/10 border border-[#10b981]/20 px-4 py-1.5 rounded-full mb-8"
            >
              <Sparkles className="w-4 h-4 text-[#10b981]" />
              <span className="text-[13px] font-medium text-[#10b981]">Unmatched Feature Suite</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-5xl md:text-7xl font-light tracking-tight mb-8 leading-[1.1]"
            >
              Powerful tools for <br />
              <span className="text-[#10b981]">Elite Developers</span>
            </motion.h1>
            <p className="text-white/40 text-lg max-w-2xl mx-auto font-medium">
              Everything you need to build, scale, and secure your applications with the speed of thought.
            </p>
          </div>

          <FeatureBentoGrid />
          <DetailedFeatures />
        </div>
      </section>

      <Footer />
    </main>
  )
}
