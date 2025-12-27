"use client"

import React, { useState, useRef, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion'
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
  Shield,
  ZapIcon,
  Cloud,
  Database,
  Lock
} from 'lucide-react'
import { Button } from '@/components/ui/button'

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
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 flex items-center justify-center relative">
              <div className="absolute inset-0 bg-[#10b981]/20 blur-md rounded-full" />
              <Zap className="w-5 h-5 text-[#10b981] fill-[#10b981] relative z-10" />
            </div>
            <a href="/" className="text-xl font-bold tracking-tight text-white">Autonity</a>
          </div>

          <div className="hidden lg:flex items-center gap-6">
            <a href="/features" className="text-[13px] font-medium text-white transition-colors">Features</a>
            {['Integrations', 'About', 'Docs', 'Pricing'].map((item) => (
              <a 
                key={item} 
                href="#" 
                className="text-[13px] font-medium text-white/60 hover:text-white transition-colors"
              >
                {item}
              </a>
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
        description="Leverage advanced neural networks to generate production-ready scripts in seconds."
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
                <span className="ml-4 text-[10px] text-white/20 font-mono tracking-widest">script.py</span>
             </div>
             <div className="p-6 font-mono text-[12px] leading-relaxed text-left">
                <div className="flex gap-4">
                  <div className="text-white/20 select-none text-right w-4">
                    {Array.from({length: 8}).map((_, i) => <div key={i}>{i + 1}</div>)}
                  </div>
                  <div className="flex-1 space-y-1">
                    <div><span className="text-purple-400">def</span> <span className="text-[#10b981]">analyze_data</span>(data):</div>
                    <div className="pl-4 text-white/60">processed = data.map(x =&gt; x * <span className="text-[#3b82f6]">2</span>)</div>
                    <div className="pl-4 text-white/60"><span className="text-purple-400">return</span> np.mean(processed)</div>
                    <div className="mt-4"><span className="text-white/40"># AI optimized loop</span></div>
                    <div className="text-white/60"><span className="text-purple-400">for</span> item <span className="text-purple-400">in</span> processed:</div>
                    <div className="pl-4 text-white/60">log.info(f<span className="text-yellow-200">"Processing {item}"</span>)</div>
                  </div>
                </div>
             </div>
          </div>
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[80%] bg-[#10b981]/20 backdrop-blur-md border border-[#10b981]/30 rounded-full py-2 px-6 flex items-center justify-between">
            <span className="text-[11px] text-[#10b981] font-medium tracking-tight">Optimizing performance...</span>
            <div className="w-4 h-4 rounded-full border-2 border-[#10b981] border-t-transparent animate-spin" />
          </div>
        </div>
      </BentoCard>

      {/* Real-time Insights Card */}
      <BentoCard 
        className="md:col-span-5"
        title="Real-time Code Insights"
        description="Monitor your code's performance and efficiency as you write it."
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

      {/* Tech Stack Card */}
      <BentoCard 
        className="md:col-span-4"
        title="Unmatched Compatibility"
        description="Seamlessly integrates with every major framework and language."
      >
        <div className="mt-4 space-y-4">
          <div className="grid grid-cols-2 gap-3">
             {[
               { name: 'TypeScript', icon: Code2 },
               { name: 'Python', icon: Terminal },
               { name: 'Rust', icon: Box },
               { name: 'Go', icon: Cpu },
               { name: 'React', icon: Share2 },
               { name: 'Next.js', icon: Zap },
             ].map((tool, i) => (
               <div key={i} className="flex items-center gap-2 bg-[#0a0a0a] border border-[#262626] rounded-lg px-3 py-2 text-[11px] text-white/60 hover:text-white transition-colors cursor-pointer">
                 <tool.icon className="w-3.5 h-3.5 text-[#10b981]" />
                 {tool.name}
               </div>
             ))}
          </div>
        </div>
      </BentoCard>

      {/* Cloud Integration Card */}
      <BentoCard 
        className="md:col-span-4"
        title="Cloud Native Sync"
        description="Keep your development environment in sync across all devices."
      >
        <div className="h-[200px] relative flex flex-col justify-center gap-4">
          {[
            { name: 'AWS Lambda', active: true, offset: 'ml-0' },
            { name: 'Google Cloud', active: false, offset: 'ml-12' },
            { name: 'Vercel Edge', active: true, offset: 'ml-4' },
            { name: 'Netlify Functions', active: false, offset: 'ml-20' },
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

      {/* Security Card */}
      <BentoCard 
        className="md:col-span-4"
        title="Enterprise Security"
        description="Automated security auditing and vulnerability scanning."
      >
        <div className="h-[200px] relative flex items-center justify-center">
          <div className="w-full h-full bg-gradient-to-t from-[#10b981]/10 to-transparent absolute bottom-0" />
          <svg className="w-full h-32 text-[#10b981]" viewBox="0 0 400 100">
            <motion.path
              d="M 0 50 Q 100 50 200 50 T 400 50"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="5,5"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              transition={{ duration: 2 }}
            />
          </svg>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-3 bg-[#0a0a0a] border border-[#262626] rounded-xl p-3 shadow-2xl">
            <div className="w-10 h-10 rounded-lg bg-[#262626] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-[#10b981]" />
            </div>
            <div>
              <p className="text-[12px] font-bold text-white">Vulnerability Scan</p>
              <p className="text-[10px] text-[#10b981]">0 Threats Detected</p>
            </div>
          </div>
        </div>
      </BentoCard>
    </div>
  )
}

const FeatureDetail = ({ icon: Icon, title, description, reverse = false }: { icon: any, title: string, description: string, reverse?: boolean }) => {
  return (
    <div className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-16 py-32 border-b border-white/5`}>
      <div className="flex-1 space-y-8">
        <div className="w-16 h-16 rounded-2xl bg-[#10b981]/10 border border-[#10b981]/20 flex items-center justify-center">
          <Icon className="w-8 h-8 text-[#10b981]" />
        </div>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.1]">
          {title}
        </h2>
        <p className="text-xl text-white/40 leading-relaxed max-w-xl">
          {description}
        </p>
        <ul className="space-y-4">
          {['Production ready output', 'Seamless integration', 'Enterprise-grade security'].map((item, i) => (
            <li key={i} className="flex items-center gap-3 text-white/60">
              <div className="w-5 h-5 rounded-full bg-[#10b981]/10 flex items-center justify-center">
                <CheckCircle2 className="w-3 h-3 text-[#10b981]" />
              </div>
              <span className="text-sm font-medium">{item}</span>
            </li>
          ))}
        </ul>
        <Button className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 py-6 rounded-xl font-bold transition-all">
          Learn More
        </Button>
      </div>
      <div className="flex-1 w-full aspect-square lg:aspect-video bg-[#121212] border border-[#262626] rounded-[40px] relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-[#10b981]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute inset-0 flex items-center justify-center">
           {/* Abstract visualization placeholder */}
           <div className="w-1/2 h-1/2 border border-white/10 rounded-3xl rotate-45 flex items-center justify-center">
              <div className="w-full h-full border border-[#10b981]/20 rounded-3xl animate-spin-slow" />
           </div>
        </div>
      </div>
    </div>
  )
}

const Footer = () => {
  return (
    <footer className="relative bg-[#101010] pt-24 pb-12 px-6 md:px-20 rounded-t-[60px] md:rounded-t-[80px] overflow-hidden">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
          <div className="space-y-8">
            <div className="flex items-center gap-2">
              <Zap className="w-6 h-6 text-[#10b981]" />
              <span className="text-2xl font-bold tracking-tighter text-white">Autonity</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-[240px]">
              The next generation of AI-driven development.
            </p>
          </div>
          <div>
            <h3 className="text-white font-bold mb-8 text-sm uppercase tracking-widest">Platform</h3>
            <ul className="space-y-4">
              {['Features', 'Integrations', 'Pricing', 'Documentation'].map((link) => (
                <li key={link}><a href="#" className="text-white/50 hover:text-[#10b981] transition-colors text-sm">{link}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold mb-8 text-sm uppercase tracking-widest">Company</h3>
            <ul className="space-y-4">
              {['About', 'Blog', 'Careers', 'Contact'].map((link) => (
                <li key={link}><a href="#" className="text-white/50 hover:text-[#10b981] transition-colors text-sm">{link}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold mb-8 text-sm uppercase tracking-widest">Support</h3>
            <ul className="space-y-4">
              {['Help Center', 'API Status', 'Security', 'Privacy'].map((link) => (
                <li key={link}><a href="#" className="text-white/50 hover:text-[#10b981] transition-colors text-sm">{link}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/40 text-[12px]">Copyright © 2025 Autonity. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#10b981]/30 overflow-x-hidden">
      <Navbar />
      
      {/* Header Section */}
      <section className="pt-48 pb-24 relative px-6">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 bg-[#10b981]/10 border border-[#10b981]/20 px-4 py-1.5 rounded-full mb-8"
          >
            <Rocket className="w-4 h-4 text-[#10b981]" />
            <span className="text-[13px] font-medium text-[#10b981]">Platform Features</span>
          </motion.div>
          <h1 className="text-5xl md:text-8xl font-light tracking-tight mb-8 leading-[1]">
            Everything you need to <br />
            <span className="text-[#10b981]">build faster.</span>
          </h1>
          <p className="text-xl text-white/40 max-w-2xl mx-auto leading-relaxed">
            Powerful tools designed for the modern developer. Automate the mundane and focus on what matters.
          </p>
        </div>
      </section>

      {/* Bento Grid Section */}
      <section className="py-24 px-6">
        <div className="container mx-auto">
          <FeatureBentoGrid />
        </div>
      </section>

      {/* Detailed Features Section */}
      <section className="py-24 px-6 relative">
        <div className="container mx-auto">
          <div className="text-center mb-32">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Deep Dive into Features</h2>
            <div className="w-24 h-1 bg-[#10b981] mx-auto rounded-full" />
          </div>

          <FeatureDetail 
            icon={ZapIcon}
            title="Lightning Fast Execution"
            description="Our distributed edge network ensures your scripts run with sub-millisecond latency, no matter where your users are located."
          />

          <FeatureDetail 
            icon={Shield}
            title="Proactive Security"
            reverse
            description="Built-in security protocols automatically scan your code for vulnerabilities and apply real-time protection against common attack vectors."
          />

          <FeatureDetail 
            icon={Cloud}
            title="Universal Integration"
            description="Connect Autonity with your existing CI/CD pipelines, cloud providers, and development tools with a single line of code."
          />

          <FeatureDetail 
            icon={Database}
            title="Contextual Intelligence"
            reverse
            description="Our AI models learn from your codebase's context to provide hyper-relevant suggestions and automated refactoring that actually works."
          />
        </div>

        {/* Background Decorative Elements */}
        <div className="absolute top-1/4 left-0 -translate-x-1/2 w-[600px] h-[600px] bg-[#10b981]/5 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-1/4 right-0 translate-x-1/2 w-[600px] h-[600px] bg-[#10b981]/5 rounded-full blur-[120px] -z-10" />
      </section>

      {/* Final CTA */}
      <section className="py-40 px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="bg-gradient-to-br from-[#121212] to-[#10b981]/10 border border-white/10 rounded-[40px] p-12 md:p-24 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.1),transparent_50%)]" />
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 relative z-10">
              Ready to supercharge your workflow?
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative z-10">
              <Button className="bg-[#10b981] hover:bg-[#10b981]/90 text-black px-10 py-7 rounded-2xl font-bold text-lg">
                Get Started for Free
              </Button>
              <Button className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-10 py-7 rounded-2xl font-bold text-lg">
                Schedule a Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
