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

const BentoCard = ({ children, className, title, description }: { children?: React.ReactNode, className?: string, title?: string, description?: string }) => {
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
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`relative group bg-[#121212] border border-[#262626] rounded-3xl overflow-hidden p-8 flex flex-col transition-all duration-300 hover:border-[#10b981]/30 ${className}`}
      style={{
        '--mouse-x': `${mousePosition.x}px`,
        '--mouse-y': `${mousePosition.y}px`,
      } as any}
    >
      <div className="bento-card-glow" />
      <div className="relative z-10 flex-1">
        {children}
      </div>
      {(title || description) && (
        <div className="relative z-10 mt-6">
          {title && <h3 className="text-xl font-bold text-white mb-2">{title}</h3>}
          {description && <p className="text-white/40 text-[14px] leading-relaxed">{description}</p>}
        </div>
      )}
    </div>
  )
}

const FeatureBentoGrid = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-7xl mx-auto">
      {/* Large Top Left Card */}
      <BentoCard 
        className="md:col-span-7 min-h-[480px] bg-gradient-to-b from-[#121212] to-[#10b981]/5"
        title="AI-Powered Script Generation"
        description="Leverage advanced neural networks to generate production-ready scripts in seconds. Optimized for performance and readability."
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
                <span className="ml-4 text-[10px] text-white/20 font-mono tracking-widest">generator.ts</span>
             </div>
             <div className="p-6 font-mono text-[12px] leading-relaxed text-left">
                <div className="flex gap-4">
                  <div className="text-white/20 select-none text-right w-4">
                    {Array.from({length: 8}).map((_, i) => <div key={i}>{i + 1}</div>)}
                  </div>
                  <div className="flex-1 space-y-1">
                    <div><span className="text-[#10b981]">async function</span> <span className="text-[#3b82f6]">optimizeCode</span>(input) &#123;</div>
                    <div className="pl-4 text-white/60"><span className="text-purple-400">const</span> results = <span className="text-purple-400">await</span> ai.process(input);</div>
                    <div className="pl-4 text-white/60"><span className="text-purple-400">return</span> results.map(r =&gt; (&#123;</div>
                    <div className="pl-8 text-white/60">...r,</div>
                    <div className="pl-8 text-white/60">optimized: <span className="text-[#3b82f6]">true</span></div>
                    <div className="pl-4 text-white/60">&#125;));</div>
                    <div>&#125;</div>
                  </div>
                </div>
             </div>
          </div>
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[80%] bg-[#10b981]/20 backdrop-blur-md border border-[#10b981]/30 rounded-full py-2 px-6 flex items-center justify-between">
            <span className="text-[11px] text-[#10b981] font-medium tracking-tight">Generating optimized logic...</span>
            <div className="w-4 h-4 rounded-full border-2 border-[#10b981] border-t-transparent animate-spin" />
          </div>
        </div>
      </BentoCard>

      {/* Real-time Analysis Card */}
      <BentoCard 
        className="md:col-span-5"
        title="Real-time Code Health"
        description="Monitor your code's performance and security in real-time as you type."
      >
        <div className="h-[240px] flex items-center justify-center relative">
          <div className="w-24 h-24 rounded-3xl bg-[#0a0a0a] border border-[#262626] flex items-center justify-center relative z-10 shadow-xl group-hover:border-[#10b981]/40 transition-colors">
             <div className="w-12 h-12 bg-[#10b981] rounded-lg flex items-center justify-center rotate-45">
                <div className="rotate-[-45deg] text-[#0a0a0a]">
                   <Activity className="w-6 h-6" />
                </div>
             </div>
          </div>
          {/* Animated Glow Squares */}
          <div className="absolute inset-0 flex items-center justify-center opacity-40">
            <div className="w-48 h-48 border border-[#10b981]/20 rounded-3xl rotate-12 animate-pulse" />
            <div className="w-40 h-40 border border-[#10b981]/10 rounded-3xl -rotate-12" />
          </div>
        </div>
      </BentoCard>

      {/* Cloud Integration Card */}
      <BentoCard 
        className="md:col-span-4"
        title="Seamless Ecosystem"
        description="Integrate with your favorite tools and cloud providers out of the box."
      >
        <div className="mt-4 space-y-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/30">Native Integrations</p>
          <div className="grid grid-cols-2 gap-3">
             {[
               { name: 'GitHub', icon: GitBranch },
               { name: 'Vercel', icon: Box },
               { name: 'AWS', icon: Globe },
               { name: 'Azure', icon: Cpu },
               { name: 'Docker', icon: Layers },
               { name: 'Kubernetes', icon: Layout },
             ].map((tool, i) => (
               <div key={i} className="flex items-center gap-2 bg-[#0a0a0a] border border-[#262626] rounded-lg px-3 py-2 text-[11px] text-white/60 hover:text-white transition-colors cursor-pointer">
                 <tool.icon className="w-3.5 h-3.5 text-[#10b981]" />
                 {tool.name}
               </div>
             ))}
          </div>
        </div>
      </BentoCard>

      {/* Smart Suggestions Card */}
      <BentoCard 
        className="md:col-span-4"
        title="Contextual Suggestions"
        description="AI that understands your project's unique architecture and coding patterns."
      >
        <div className="h-[200px] relative flex flex-col justify-center gap-4">
          {[
            { name: 'Dependency Mapping', active: true, offset: 'ml-0' },
            { name: 'Refactoring Engine', active: false, offset: 'ml-12' },
            { name: 'Style Enforcement', active: true, offset: 'ml-4' },
            { name: 'Security Audit', active: false, offset: 'ml-20' },
          ].map((item, i) => (
            <div key={i} className={`flex items-center gap-3 ${item.offset}`}>
              <div className={`w-3 h-3 rounded-full border-2 ${item.active ? 'bg-[#10b981] border-[#10b981]' : 'border-white/10'}`} />
              <div className={`px-4 py-2 rounded-full border text-[12px] font-medium ${item.active ? 'bg-[#10b981]/10 border-[#10b981]/30 text-white' : 'bg-transparent border-white/5 text-white/20'}`}>
                {item.name}
              </div>
            </div>
          ))}
        </div>
      </BentoCard>

      {/* Error Prevention Card */}
      <BentoCard 
        className="md:col-span-4"
        title="Predictive Debugging"
        description="Catch potential bugs and bottlenecks before they hit production environments."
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
              <ShieldCheck className="w-5 h-5 text-[#10b981]" />
            </div>
            <div>
              <p className="text-[12px] font-bold text-white">Scan Complete</p>
              <p className="text-[10px] text-[#10b981]">0 vulnerabilities found</p>
            </div>
          </div>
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
      benefits: ["Context-aware logic", "Framework-specific syntax", "Project-wide consistency"]
    },
    {
      title: "Automated Documentation",
      description: "Say goodbye to outdated READMEs. Autonity automatically generates and maintains documentation for your functions, components, and APIs in real-time.",
      icon: FileCode,
      benefits: ["TSDoc generation", "API endpoint docs", "Component storyboards"]
    },
    {
      title: "Security Shield",
      description: "Every line of code generated or written is scanned against a database of known vulnerabilities. We ensure your secrets are never committed and your logic is robust.",
      icon: Lock,
      benefits: ["Secret detection", "XSS prevention", "SQL injection guard"]
    },
    {
      title: "Team Collaboration",
      description: "Share code snippets, architectural decisions, and AI prompts with your team effortlessly. Synchronize coding standards across the entire organization.",
      icon: MessageSquare,
      benefits: ["Shared prompt library", "Code review assistance", "Team style guides"]
    },
    {
      title: "Performance Analytics",
      description: "Visualize how your code changes impact bundle size, runtime performance, and user experience with deep-dive analytics integrated into your workflow.",
      icon: BarChart3,
      benefits: ["Bundle size tracking", "Runtime profiling", "Memory leak detection"]
    },
    {
      title: "Customizable Engines",
      description: "Fine-tune the AI to follow your company's internal design patterns and architectural preferences. Train it on your private repositories securely.",
      icon: Settings,
      benefits: ["Private LLM training", "Design system alignment", "Custom linting rules"]
    }
  ]

  return (
    <div className="mt-32 max-w-7xl mx-auto px-6">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
          Deep Dive into <span className="text-[#10b981]">Capabilities</span>
        </h2>
        <p className="text-white/40 text-lg max-w-2xl mx-auto">
          Explore the advanced engineering that powers the world's most sophisticated AI developer tool.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {details.map((detail, i) => (
          <div key={i} className="bg-[#121212] border border-[#262626] rounded-3xl p-8 hover:border-[#10b981]/30 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-2xl bg-[#10b981]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <detail.icon className="w-6 h-6 text-[#10b981]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-4">{detail.title}</h3>
            <p className="text-white/40 text-sm leading-relaxed mb-6">
              {detail.description}
            </p>
            <div className="space-y-3">
              {detail.benefits.map((benefit, j) => (
                <div key={j} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#10b981]/60" />
                  <span className="text-[12px] text-white/60">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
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
