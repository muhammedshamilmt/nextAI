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
  BarChart3,
  MousePointer2,
  Lock,
  Cloud
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { FAQ } from '@/components/FAQ'
import { FinalCTA } from '@/components/FinalCTA'
import { FloatingPrompt } from '@/components/FloatingPrompt'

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
            <a href="/features" className="text-[13px] font-medium text-[#10b981] transition-colors">Features</a>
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
          {/* Animated Glow Squares */}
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
          {/* Connecting Lines */}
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

const FooterSpotlightText = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { damping: 20, stiffness: 300 }
  const mX = useSpring(mouseX, springConfig)
  const mY = useSpring(mouseY, springConfig)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full cursor-default"
    >
      <motion.div
        className="absolute inset-0 pointer-events-none opacity-0"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              0px circle at ${mX}px ${mY}px,
              transparent,
              transparent
            )
          `,
        }}
      />
      <div className="relative">
        <motion.h1 
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-[20vw] font-black leading-none tracking-tighter text-white/[0.04] select-none text-center relative z-10"
        >
          NextAi
        </motion.h1>
        <motion.h1 
          className="text-[20vw] font-black leading-none tracking-tighter text-[#10b981] select-none text-center absolute inset-0 z-20 pointer-events-none"
          style={{
            maskImage: useMotionTemplate`
              radial-gradient(
                150px circle at ${mX}px ${mY}px,
                black 0%,
                transparent 100%
              )
            `,
            WebkitMaskImage: useMotionTemplate`
              radial-gradient(
                150px circle at ${mX}px ${mY}px,
                black 0%,
                transparent 100%
              )
            `,
          }}
        >
          NextAi
        </motion.h1>
      </div>
    </div>
  )
}

const Footer = () => {
  return (
    <footer className="relative bg-[#101010] pt-24 pb-12 px-6 md:px-20 rounded-t-[60px] md:rounded-t-[80px] overflow-hidden">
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
                <span className="text-2xl font-bold tracking-tighter text-white">NextAi</span>
              </div>
              <p className="text-white/60 text-sm leading-relaxed max-w-[240px]">
                NextAi enables developers and teams to build high-quality applications faster with AI power.
              </p>
              <div>
                <h3 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Follow us</h3>
                <div className="flex gap-3">
                  {[
                    { icon: Facebook, label: 'Facebook' },
                    { icon: Twitter, label: 'Twitter' },
                    { icon: Instagram, label: 'Instagram' },
                    { icon: Linkedin, label: 'LinkedIn' }
                  ].map((social, i) => (
                    <a 
                      key={i}
                      href="#" 
                      aria-label={social.label}
                      className="w-10 h-10 rounded-full bg-[#10b981]/10 border border-[#10b981]/20 flex items-center justify-center text-[#10b981] hover:bg-[#10b981] hover:text-[#0a0a0a] transition-all duration-300 hover:scale-110"
                    >
                      <social.icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-white font-bold mb-8 text-sm uppercase tracking-widest">Quick Links</h3>
              <ul className="space-y-4">
                {['About us', 'Competencies', 'Certification Process', 'Accreditation'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-white/50 hover:text-[#10b981] transition-colors text-sm font-medium">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold mb-8 text-sm uppercase tracking-widest">Policies & Resources</h3>
              <ul className="space-y-4">
                {['Impartiality Policy', 'Certification Policy', 'Use Of The AI Mark', 'Sitemap'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-white/50 hover:text-[#10b981] transition-colors text-sm font-medium">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold mb-8 text-sm uppercase tracking-widest">Reach us</h3>
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <MapPin className="w-5 h-5 text-[#10b981] shrink-0 mt-0.5" />
                  <p className="text-white/50 text-sm leading-relaxed">
                    213-4, Tech Hub Bldg,<br />
                    Innovation Street 2,<br />
                    San Francisco, CA, USA
                  </p>
                </div>
                <div className="flex gap-4 items-center">
                  <Mail className="w-5 h-5 text-[#10b981] shrink-0" />
                  <a href="mailto:hello@nextai.com" className="text-white/50 hover:text-[#10b981] transition-colors text-sm">
                    hello@nextai.com
                  </a>
                </div>
                <div className="space-y-3">
                  <div className="flex gap-4 items-center">
                    <Phone className="w-5 h-5 text-[#10b981] shrink-0" />
                    <a href="tel:+15551234567" className="text-white/50 hover:text-[#10b981] transition-colors text-sm">
                      +1 (555) 123 4567
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative border-t border-white/5 pt-12 -mx-6 md:-mx-20 overflow-hidden group/footer">
             <FooterSpotlightText />
          </div>

          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-white/40 text-[12px] font-medium tracking-wide">
              Copyright © 2025 NextAi. All rights reserved.
            </p>
            <div className="flex gap-8">
              {['Terms Of Use', 'Privacy Policy', 'Licensing'].map((item) => (
                <a key={item} href="#" className="text-white/40 hover:text-[#10b981] transition-colors text-[12px] font-medium tracking-wide">
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
  )
}

const DetailSection = ({ 
  title, 
  subtitle, 
  description, 
  icon: Icon, 
  reversed = false, 
  children 
}: { 
  title: string, 
  subtitle: string, 
  description: string, 
  icon: any, 
  reversed?: boolean, 
  children?: React.ReactNode 
}) => {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className={`flex flex-col lg:flex-row items-center gap-16 ${reversed ? 'lg:flex-row-reverse' : ''}`}>
          <div className="flex-1 space-y-8">
            <div className="inline-flex items-center gap-2 bg-[#10b981]/10 border border-[#10b981]/20 px-4 py-1.5 rounded-full">
              <Icon className="w-4 h-4 text-[#10b981]" />
              <span className="text-[13px] font-medium text-[#10b981] uppercase tracking-wider">{subtitle}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-[1.1]">
              {title}
            </h2>
            <p className="text-lg text-white/50 leading-relaxed max-w-xl">
              {description}
            </p>
            <div className="pt-4">
              <Button className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 py-6 rounded-2xl font-bold flex items-center gap-2 group">
                Learn more
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
          <div className="flex-1 w-full">
            <div className="relative group">
              <div className="absolute inset-0 bg-[#10b981]/10 blur-[100px] rounded-full -z-10 group-hover:bg-[#10b981]/20 transition-all duration-700" />
              {children || (
                <div className="bg-[#121212] border border-[#262626] rounded-[40px] aspect-video w-full flex items-center justify-center overflow-hidden">
                  <div className="text-[#10b981]/20">
                    <Icon className="w-32 h-32" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#10b981]/30 overflow-x-hidden">
      <Navbar />

      {/* Hero Header */}
      <section className="pt-52 pb-24 relative">
        <div className="container mx-auto px-6 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-8"
          >
            Capabilities of <span className="text-[#10b981]">Autonity</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="text-xl text-white/40 max-w-2xl mx-auto leading-relaxed"
          >
            Explore the powerful features that make Autonity the most advanced AI development platform in the world.
          </motion.p>
        </div>
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-[radial-gradient(circle_at_50%_-20%,rgba(16,185,129,0.1),transparent_70%)] -z-10" />
      </section>

      {/* Bento Grid */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <FeatureBentoGrid />
        </div>
      </section>

      {/* Detailed Features */}
      <div className="mt-20">
        <DetailSection 
          subtitle="Code Generation"
          title="Transform your ideas into production-ready code"
          description="Our advanced AI models understand context, architectural patterns, and security best practices to generate code that isn't just functional, but exceptional."
          icon={Code2}
        >
          <div className="w-full bg-[#0a0a0a] border border-[#262626] rounded-2xl overflow-hidden shadow-2xl">
            <div className="bg-[#121212] border-b border-[#262626] px-4 py-3 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/20" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/20" />
              </div>
              <span className="text-[11px] text-white/30 font-mono ml-2">auth_service.ts</span>
            </div>
            <div className="p-8 font-mono text-[13px] leading-relaxed text-left">
              <div className="flex gap-4">
                <div className="text-white/20 select-none text-right w-6">
                  {Array.from({length: 10}).map((_, i) => <div key={i}>{i + 1}</div>)}
                </div>
                <div className="flex-1 space-y-1">
                  <div><span className="text-purple-400">async function</span> <span className="text-blue-400">validateSession</span>(token: <span className="text-yellow-200">string</span>) &#123;</div>
                  <div className="pl-4 text-white/60">
                    <span className="text-purple-400">const</span> payload = <span className="text-purple-400">await</span> jwt.verify(token);
                  </div>
                  <div className="pl-4 text-white/60">
                    <span className="text-purple-400">if</span> (!payload) <span className="text-purple-400">throw new</span> Error(<span className="text-yellow-200">'Invalid token'</span>);
                  </div>
                  <div className="pl-4 text-[#10b981]">
                    // AI optimization: Cache session data
                  </div>
                  <div className="pl-4 text-white/60">
                    <span className="text-purple-400">return await</span> redis.get(`session:${payload.sub}`);
                  </div>
                  <div>&#125;</div>
                </div>
              </div>
            </div>
          </div>
        </DetailSection>

        <DetailSection 
          subtitle="Real-time Analytics"
          title="Gain deep insights into your code performance"
          description="Monitor execution speed, resource usage, and success rates in real-time. Identify bottlenecks before they become problems with AI-powered forecasting."
          icon={BarChart3}
          reversed
        >
          <div className="bg-[#121212] border border-[#262626] rounded-[40px] p-8 aspect-video w-full flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-white/40 text-sm font-medium mb-1">Weekly Success Rate</p>
                <h4 className="text-3xl font-bold text-white">99.98%</h4>
              </div>
              <div className="bg-[#10b981]/10 px-3 py-1 rounded-full border border-[#10b981]/20 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
                <span className="text-[11px] text-[#10b981] font-bold">+2.4%</span>
              </div>
            </div>
            <div className="h-32 flex items-end gap-2 px-2">
              {[40, 60, 45, 80, 55, 90, 75, 85, 95, 80, 100].map((h, i) => (
                <motion.div 
                  key={i}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  transition={{ delay: i * 0.05, duration: 0.5 }}
                  className="flex-1 bg-gradient-to-t from-[#10b981]/20 to-[#10b981] rounded-t-sm"
                />
              ))}
            </div>
          </div>
        </DetailSection>

        <DetailSection 
          subtitle="Security First"
          title="Automated security auditing and patching"
          description="Autonity scans your code for vulnerabilities in real-time, providing instant fixes for common security flaws and enforcing enterprise-grade compliance."
          icon={ShieldCheck}
        >
          <div className="relative group">
            <div className="bg-[#0a0a0a] border border-[#262626] rounded-3xl p-8 overflow-hidden">
               <div className="flex items-center gap-4 mb-8">
                 <div className="w-12 h-12 rounded-2xl bg-red-500/10 flex items-center justify-center border border-red-500/20">
                   <ShieldCheck className="w-6 h-6 text-red-500" />
                 </div>
                 <div>
                   <h4 className="text-white font-bold">Vulnerability Detected</h4>
                   <p className="text-white/40 text-xs">SQL Injection risk at line 24</p>
                 </div>
               </div>
               <div className="space-y-4">
                 <div className="bg-red-500/5 border border-red-500/10 p-4 rounded-xl text-[12px] font-mono text-red-400 line-through">
                   query = `SELECT * FROM users WHERE id = ${id}`;
                 </div>
                 <div className="flex justify-center">
                   <ArrowRight className="w-4 h-4 text-white/20 rotate-90" />
                 </div>
                 <div className="bg-[#10b981]/5 border border-[#10b981]/10 p-4 rounded-xl text-[12px] font-mono text-[#10b981] flex items-center justify-between">
                   <span>query = "SELECT * FROM users WHERE id = ?";</span>
                   <span className="bg-[#10b981] text-black text-[10px] font-bold px-2 py-0.5 rounded">Fixed</span>
                 </div>
               </div>
            </div>
            {/* Floating badges */}
            <div className="absolute -top-4 -right-4 bg-[#10b981] text-black text-[11px] font-bold px-4 py-2 rounded-xl shadow-2xl rotate-12">
              AI Secured
            </div>
          </div>
        </DetailSection>

        <DetailSection 
          subtitle="Cloud Integration"
          title="Seamlessly deploy to any cloud provider"
          description="Connect your AWS, Azure, or Google Cloud account and let Autonity handle the infrastructure, scaling, and monitoring automatically."
          icon={Cloud}
          reversed
        >
          <div className="grid grid-cols-2 gap-4">
            {[
              { name: 'AWS', icon: Cpu, status: 'Connected' },
              { name: 'Azure', icon: Layout, status: 'Active' },
              { name: 'GCP', icon: Globe, status: 'Pending' },
              { name: 'Vercel', icon: Box, status: 'Connected' },
            ].map((cloud, i) => (
              <div key={i} className="bg-[#121212] border border-[#262626] p-6 rounded-3xl hover:border-[#10b981]/30 transition-all group/cloud">
                <cloud.icon className="w-8 h-8 text-white/20 mb-4 group-hover/cloud:text-[#10b981] transition-colors" />
                <h4 className="text-white font-bold text-sm mb-1">{cloud.name}</h4>
                <p className={`text-[10px] font-bold uppercase tracking-widest ${cloud.status === 'Connected' || cloud.status === 'Active' ? 'text-[#10b981]' : 'text-white/20'}`}>
                  {cloud.status}
                </p>
              </div>
            ))}
          </div>
        </DetailSection>
      </div>

      <div className="container mx-auto px-6 mb-40">
        <FAQ />
      </div>

      <FinalCTA />
      <FloatingPrompt />
      <Footer />
    </main>
  )
}
