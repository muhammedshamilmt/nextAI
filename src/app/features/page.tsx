"use client"

import React, { useState, useRef, useEffect } from 'react'
import { motion, useScroll, useTransform, useMotionTemplate, useSpring, useMotionValue } from 'framer-motion'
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
  Code2, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight,
  Search,
  Settings,
  User,
  FileCode,
  MapPin,
  Mail,
  Phone,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  ChevronDown
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Testimonial } from '@/components/Testimonial'
import { FAQ } from '@/components/FAQ'
import { FinalCTA } from '@/components/FinalCTA'
import { LogoMarquee } from '@/components/LogoMarquee'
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
            <a href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 flex items-center justify-center relative">
                <div className="absolute inset-0 bg-[#10b981]/20 blur-md rounded-full" />
                <Zap className="w-5 h-5 text-[#10b981] fill-[#10b981] relative z-10" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">Autonity</span>
            </a>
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
               { name: 'Python', icon: Terminal },
               { name: 'VS Code', icon: Box },
               { name: 'Java', icon: Cpu },
               { name: 'Atom', icon: Zap },
               { name: 'Bitbucket', icon: GitBranch },
               { name: 'PHP', icon: Layers },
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

const DetailedFeature = ({ title, description, icon: Icon, image, reversed }: { title: string, description: string, icon: any, image: string, reversed?: boolean }) => {
  return (
    <div className={`flex flex-col ${reversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-16 py-32`}>
      <div className="flex-1 space-y-8">
        <div className="w-16 h-16 rounded-2xl bg-[#10b981]/10 border border-[#10b981]/20 flex items-center justify-center">
          <Icon className="w-8 h-8 text-[#10b981]" />
        </div>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
          {title}
        </h2>
        <p className="text-xl text-white/40 leading-relaxed max-w-xl">
          {description}
        </p>
        <ul className="space-y-4 pt-4">
          {[
            "Fully automated workflows",
            "Real-time collaboration tools",
            "Enterprise-grade security"
          ].map((item, i) => (
            <li key={i} className="flex items-center gap-3 text-white/60">
              <CheckCircle2 className="w-5 h-5 text-[#10b981]" />
              {item}
            </li>
          ))}
        </ul>
        <Button className="bg-white hover:bg-white/90 text-black font-bold px-8 py-6 rounded-2xl flex items-center gap-2 text-lg">
          Learn More <ArrowRight className="w-5 h-5" />
        </Button>
      </div>
      <div className="flex-1 w-full">
        <div className="relative aspect-square md:aspect-video lg:aspect-square bg-[#121212] border border-[#262626] rounded-[40px] overflow-hidden group">
          <div className="absolute inset-0 bg-[#10b981]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover opacity-50 group-hover:opacity-80 transition-all duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent opacity-60" />
        </div>
      </div>
    </div>
  )
}

export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#10b981]/30 overflow-x-hidden">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-48 pb-20 relative">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-[#10b981]/10 border border-[#10b981]/20 px-4 py-1.5 rounded-full mb-8"
          >
            <Sparkles className="w-4 h-4 text-[#10b981]" />
            <span className="text-[13px] font-medium text-[#10b981]">Explore our features</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-bold tracking-tight mb-8"
          >
            Built for the <br />
            <span className="text-[#10b981]">Next Generation</span>
          </motion.h1>
          <p className="text-xl text-white/40 max-w-2xl mx-auto mb-20 leading-relaxed">
            Everything you need to build, scale and manage your applications with the power of AI.
          </p>
        </div>
      </section>

      {/* Bento Grid Section */}
      <section className="pb-20 relative px-6">
        <div className="container mx-auto">
          <FeatureBentoGrid />
        </div>
      </section>

      {/* Detailed Features Section */}
      <section className="py-20 relative px-6">
        <div className="container mx-auto">
          <DetailedFeature 
            title="Advanced AI Code Assistance"
            description="Our proprietary AI models understand your codebase context, providing accurate suggestions and automated refactoring that saves hours of manual work."
            icon={Code2}
            image="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1000"
          />
          
          <DetailedFeature 
            title="Seamless Integration Ecosystem"
            description="Connect with your favorite tools. From VS Code to GitHub, Autonity fits perfectly into your existing development workflow without any friction."
            icon={Layers}
            image="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=1000"
            reversed
          />

          <DetailedFeature 
            title="Real-time Performance Monitoring"
            description="Keep an eye on your application's health with built-in analytics and real-time error tracking. Spot bottlenecks before they affect your users."
            icon={Activity}
            image="https://images.unsplash.com/photo-1551288049-bbbda540d3b9?auto=format&fit=crop&q=80&w=1000"
          />
        </div>
      </section>

      <LogoMarquee />
      <FAQ />
      <FinalCTA />
      <FloatingPrompt />
      
      {/* Footer */}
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
                <div className="flex gap-4 items-center">
                  <Phone className="w-5 h-5 text-[#10b981] shrink-0" />
                  <a href="tel:+15551234567" className="text-white/50 hover:text-[#10b981] transition-colors text-sm">
                    +1 (555) 123 4567
                  </a>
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
    </main>
  )
}
