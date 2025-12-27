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
  MessageSquare,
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
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 1 }}
      className="max-w-5xl mx-auto mt-20 relative group"
    >
      <div className="absolute -inset-1 bg-gradient-to-r from-[#10b981]/20 to-[#3b82f6]/20 rounded-2xl blur-2xl opacity-50 group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />
      <div className="relative bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
        <div className="bg-[#121212] border-b border-white/5 px-4 py-3 flex items-center justify-between">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/20" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
            <div className="w-3 h-3 rounded-full bg-green-500/20" />
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 px-3 py-1 bg-white/5 rounded-md border border-white/5">
              <FileCode className="w-3.5 h-3.5 text-white/40" />
              <span className="text-[11px] text-white/40 font-mono">app.tsx</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 text-white/20">
              <Terminal className="w-3.5 h-3.5" />
              <span className="text-[11px] font-mono">Terminal</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#10b981]/10 flex items-center justify-center">
              <Zap className="w-4 h-4 text-[#10b981]" />
            </div>
          </div>
        </div>
        <div className="p-8 font-mono text-[13px] leading-relaxed text-left grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <div className="flex gap-4">
              <span className="text-white/10 select-none w-4">1</span>
              <span className="text-white/40"><span className="text-[#10b981]">import</span> &#123; <span className="text-blue-400">NextAi</span> &#125; <span className="text-[#10b981]">from</span> <span className="text-orange-300">&apos;@nextai/core&apos;</span></span>
            </div>
            <div className="flex gap-4">
              <span className="text-white/10 select-none w-4">2</span>
              <span className="text-white/40"><span className="text-[#10b981]">import</span> &#123; <span className="text-blue-400">Database</span> &#125; <span className="text-[#10b981]">from</span> <span className="text-orange-300">&apos;./lib/db&apos;</span></span>
            </div>
            <div className="flex gap-4">
              <span className="text-white/10 select-none w-4">3</span>
              <span className="text-white/40"></span>
            </div>
            <div className="flex gap-4">
              <span className="text-white/10 select-none w-4">4</span>
              <span className="text-white/40"><span className="text-[#10b981]">export async function</span> <span className="text-blue-400">POST</span>(req) &#123;</span>
            </div>
            <div className="flex gap-4 relative">
              <span className="text-white/10 select-none w-4">5</span>
              <span className="pl-4 text-[#10b981] animate-pulse">|</span>
              <div className="absolute left-12 top-0 bg-[#10b981]/10 border border-[#10b981]/30 rounded-lg p-3 backdrop-blur-md shadow-xl z-20">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-3 h-3 text-[#10b981]" />
                  <span className="text-[10px] font-bold text-[#10b981] uppercase tracking-wider">AI Completion</span>
                </div>
                <div className="text-white/80 whitespace-pre">
                  {"const data = await req.json();\nconst user = await Database.user.create({\n  data: { ...data }\n});\nreturn Response.json(user);"}
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-2">
                  <span className="text-[9px] text-white/20 uppercase tracking-widest font-bold">Press Tab to accept</span>
                  <div className="flex gap-1">
                    <div className="px-1.5 py-0.5 rounded bg-white/10 text-[9px] text-white/60 font-bold border border-white/10">⌘ K</div>
                    <div className="px-1.5 py-0.5 rounded bg-white/10 text-[9px] text-white/60 font-bold border border-white/10">ESC</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="hidden md:block bg-white/5 rounded-xl border border-white/5 p-6 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4">
                <Activity className="w-4 h-4 text-[#10b981] opacity-40" />
             </div>
             <div className="space-y-6">
                <div>
                   <div className="text-white/20 text-[10px] uppercase tracking-widest font-bold mb-2">Build Output</div>
                   <div className="flex items-center gap-2 text-[#10b981] text-[12px]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Ready in 420ms
                   </div>
                </div>
                <div>
                   <div className="text-white/20 text-[10px] uppercase tracking-widest font-bold mb-2">Dependencies</div>
                   <div className="grid grid-cols-2 gap-2">
                      {['@nextai/core', 'framer-motion', 'lucide-react', 'tailwindcss'].map((dep) => (
                         <div key={dep} className="px-2 py-1 rounded bg-white/5 border border-white/5 text-[10px] text-white/40">
                            {dep}
                         </div>
                      ))}
                   </div>
                </div>
                <div className="pt-4 border-t border-white/5">
                   <div className="text-white/20 text-[10px] uppercase tracking-widest font-bold mb-3">Live Console</div>
                   <div className="space-y-1.5 text-[11px] font-mono">
                      <div className="text-white/40">&gt; npm run dev</div>
                      <div className="text-[#10b981]">✓ Compiled successfully</div>
                      <div className="text-white/40">&gt; server started on port 3000</div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

const BentoCard = ({ children, className, title, description, icon: Icon }: { children?: React.ReactNode, className?: string, title?: string, description?: string, icon?: any }) => {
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
      className={`relative group bg-[#121212] border border-[#262626] rounded-[32px] overflow-hidden p-8 flex flex-col transition-all duration-300 hover:border-[#10b981]/30 ${className}`}
    >
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(16,185,129,0.06), transparent 80%)`
        }}
      />
      <div className="relative z-10 flex-1">
        {children}
      </div>
      {(title || description) && (
        <div className="relative z-10 mt-8">
          {Icon && (
            <div className="w-10 h-10 rounded-xl bg-[#10b981]/10 border border-[#10b981]/20 flex items-center justify-center mb-6">
              <Icon className="w-5 h-5 text-[#10b981]" />
            </div>
          )}
          {title && <h3 className="text-xl font-bold text-white mb-3">{title}</h3>}
          {description && <p className="text-white/40 text-[15px] leading-relaxed">{description}</p>}
        </div>
      )}
    </div>
  )
}

const FeatureBentoGrid = () => {
  return (
    <div className="space-y-12">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Everything you need to <span className="text-[#10b981]">build faster.</span></h2>
        <p className="text-lg text-white/40 leading-relaxed">Powerful features designed to help you focus on what matters: building incredible software.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <BentoCard 
          className="md:col-span-8 min-h-[400px]"
          title="Context-Aware Completions"
          description="NextAi understands your entire project structure, not just the current file, providing accurate suggestions that actually work."
          icon={Code2}
        >
          <div className="relative h-full w-full bg-gradient-to-br from-[#10b981]/10 to-transparent rounded-2xl border border-white/5 p-6 overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
             <div className="space-y-4 font-mono text-xs">
                <div className="flex gap-4">
                  <span className="text-white/10">1</span>
                  <span className="text-white/60">export const useAuth = () =&gt; &#123;</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-white/10">2</span>
                  <span className="pl-4 text-white/60">const context = useContext(AuthContext);</span>
                </div>
                <div className="flex gap-4 bg-[#10b981]/10 border-l-2 border-[#10b981] py-1 -ml-6 pl-10">
                  <span className="text-white/10 -ml-10 w-4">3</span>
                  <span className="text-[#10b981]">if (!context) throw new Error(&quot;useAuth must be used within...&quot;);</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-white/10">4</span>
                  <span className="pl-4 text-white/60">return context;</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-white/10">5</span>
                  <span className="text-white/60">&#125;</span>
                </div>
             </div>
             <div className="absolute bottom-6 right-6 flex items-center gap-2 bg-[#10b981] text-[#0a0a0a] px-3 py-1 rounded-full text-[10px] font-bold">
                <Sparkles className="w-3 h-3" />
                AI Refactored
             </div>
          </div>
        </BentoCard>

        <BentoCard 
          className="md:col-span-4"
          title="Real-time Debugging"
          description="Identify and fix errors instantly as you write code."
          icon={Activity}
        >
          <div className="h-full flex items-center justify-center">
             <div className="relative">
                <div className="w-32 h-32 rounded-full border-2 border-dashed border-[#10b981]/20 animate-[spin_10s_linear_infinite]" />
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="w-16 h-16 rounded-2xl bg-[#10b981] flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.4)]">
                      <Zap className="w-8 h-8 text-[#0a0a0a]" />
                   </div>
                </div>
             </div>
          </div>
        </BentoCard>

        <BentoCard 
          className="md:col-span-4"
          title="Multi-language Support"
          description="Seamlessly switch between Python, TypeScript, Rust, and 20+ other languages."
          icon={Layers}
        >
          <div className="grid grid-cols-2 gap-3 mt-4">
            {['TypeScript', 'Python', 'Rust', 'Go', 'PHP', 'Ruby'].map((lang) => (
              <div key={lang} className="px-3 py-2 bg-white/5 border border-white/5 rounded-xl text-[11px] font-medium text-white/60 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                {lang}
              </div>
            ))}
          </div>
        </BentoCard>

        <BentoCard 
          className="md:col-span-8"
          title="Integrated Ecosystem"
          description="From VS Code to GitHub, NextAi fits perfectly into your existing development workflow."
          icon={Share2}
        >
          <div className="flex items-center justify-center h-full gap-8">
            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
              <Box className="w-8 h-8 text-white/40" />
            </div>
            <div className="w-1 h-1 rounded-full bg-white/10" />
            <div className="w-1 h-1 rounded-full bg-white/10" />
            <div className="w-20 h-20 rounded-3xl bg-[#10b981] flex items-center justify-center shadow-[0_0_40px_rgba(16,185,129,0.3)]">
              <Zap className="w-10 h-10 text-[#0a0a0a]" />
            </div>
            <div className="w-1 h-1 rounded-full bg-white/10" />
            <div className="w-1 h-1 rounded-full bg-white/10" />
            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
              <GitBranch className="w-8 h-8 text-white/40" />
            </div>
          </div>
        </BentoCard>
      </div>
    </div>
  )
}

const CaseStudy = () => {
  return (
    <section className="py-40">
      <div className="bg-[#121212] border border-[#262626] rounded-[48px] overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#10b981]/5 rounded-full blur-[120px] -z-0" />
        <div className="flex flex-col lg:flex-row items-stretch min-h-[600px]">
          <div className="flex-1 p-8 md:p-16 flex flex-col justify-center relative z-10">
            <div className="flex items-center gap-2 text-[#10b981] font-bold text-sm uppercase tracking-widest mb-8">
              <ShieldCheck className="w-4 h-4" />
              Enterprise Case Study
            </div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8 leading-[1.1]">How <span className="text-white">TechCorp</span> reduced dev time by <span className="text-[#10b981]">40%.</span></h2>
            <p className="text-xl text-white/40 leading-relaxed mb-12 max-w-xl">
              &quot;NextAi has completely transformed our engineering workflow. We&apos;re shipping features faster and with significantly fewer bugs than ever before.&quot;
            </p>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#10b981] to-[#3b82f6]" />
              <div>
                <div className="text-white font-bold text-lg">Sarah Jenkins</div>
                <div className="text-white/40 text-sm">VP of Engineering, TechCorp</div>
              </div>
            </div>
          </div>
          <div className="flex-1 bg-[#1a1a1a] relative overflow-hidden border-l border-[#262626]">
             <div className="absolute inset-0 bg-gradient-to-br from-[#10b981]/10 to-transparent" />
             <div className="h-full flex items-center justify-center p-12">
                <div className="w-full space-y-8">
                   {[
                      { label: 'Code velocity', value: '+42%', color: '#10b981' },
                      { label: 'Pull request time', value: '-30%', color: '#3b82f6' },
                      { label: 'Bug frequency', value: '-25%', color: '#10b981' },
                   ].map((stat, i) => (
                      <div key={i} className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-6 transform transition-transform duration-500 hover:scale-[1.05]" style={{ marginLeft: `${i * 40}px` }}>
                         <div className="flex items-center justify-between">
                            <span className="text-white/40 font-medium">{stat.label}</span>
                            <span className="text-2xl font-bold" style={{ color: stat.color }}>{stat.value}</span>
                         </div>
                         <div className="mt-4 h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                            <motion.div 
                               initial={{ width: 0 }}
                               whileInView={{ width: '70%' }}
                               transition={{ duration: 1, delay: i * 0.2 }}
                               className="h-full rounded-full" 
                               style={{ backgroundColor: stat.color }} 
                            />
                         </div>
                      </div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const FeatureShowcase = () => {
  const [activeTab, setActiveTab] = useState(0)
  
  const features = [
    {
      title: 'Global Search',
      description: 'Search across your entire infrastructure with natural language queries.',
      icon: Search,
      visual: (
        <div className="h-full flex items-center justify-center p-8">
          <div className="w-full max-w-md bg-[#0a0a0a] border border-[#262626] rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center gap-3 bg-white/5 border border-white/5 rounded-xl px-4 py-3 mb-6">
              <Search className="w-4 h-4 text-[#10b981]" />
              <span className="text-sm text-white/40 font-medium">Find where the auth service is initialized...</span>
            </div>
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="p-4 bg-white/5 border border-white/5 rounded-xl flex items-center justify-between group cursor-pointer hover:border-[#10b981]/30 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#10b981]/10 flex items-center justify-center">
                      <FileCode className="w-4 h-4 text-[#10b981]" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">src/services/auth.ts</div>
                      <div className="text-[10px] text-white/40">Line 42 • Initialized AuthProvider</div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-[#10b981] transition-colors" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Secure by Design',
      description: 'Enterprise-grade security that protects your IP and ensures compliance.',
      icon: ShieldCheck,
      visual: (
        <div className="h-full flex items-center justify-center p-8">
          <div className="relative">
            <div className="w-48 h-48 rounded-[40px] bg-gradient-to-br from-[#10b981] to-[#059669] flex items-center justify-center shadow-[0_0_50px_rgba(16,185,129,0.3)]">
              <ShieldCheck className="w-20 h-20 text-[#0a0a0a]" />
            </div>
            <motion.div 
               animate={{ rotate: 360 }}
               transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
               className="absolute -inset-8 border-2 border-dashed border-[#10b981]/20 rounded-full" 
            />
            <div className="absolute top-0 -right-4 bg-[#121212] border border-white/10 rounded-2xl p-4 shadow-2xl">
              <div className="flex items-center gap-2 text-[#10b981] text-xs font-bold mb-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                SOC2 Type II
              </div>
              <div className="text-white/40 text-[10px]">Certified Compliance</div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Cloud Scaling',
      description: 'Scale your applications effortlessly with built-in cloud orchestration.',
      icon: Globe,
      visual: (
        <div className="h-full flex items-center justify-center p-8">
           <div className="grid grid-cols-2 gap-4 w-full">
              {[
                { region: 'US-East-1', load: '42%', color: '#10b981' },
                { region: 'EU-West-1', load: '18%', color: '#3b82f6' },
                { region: 'AP-South-1', load: '65%', color: '#10b981' },
                { region: 'SA-East-1', load: '12%', color: '#3b82f6' },
              ].map((region, i) => (
                <div key={i} className="bg-[#0a0a0a] border border-[#262626] rounded-2xl p-4 relative overflow-hidden group">
                   <div className="relative z-10">
                      <div className="text-[10px] text-white/40 font-bold uppercase tracking-wider mb-1">{region.region}</div>
                      <div className="text-xl font-bold text-white">{region.load}</div>
                   </div>
                   <div className="absolute bottom-0 left-0 h-1 bg-[#10b981] transition-all duration-1000" style={{ width: region.load, backgroundColor: region.color }} />
                </div>
              ))}
           </div>
        </div>
      )
    }
  ]

  return (
    <div className="py-40">
      <div className="flex flex-col lg:flex-row gap-20">
        <div className="flex-1 space-y-12">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Scale without the <br /><span className="text-[#10b981]">complexity.</span></h2>
            <p className="text-xl text-white/40 leading-relaxed max-w-xl">
              Focus on building products, while we handle the heavy lifting of infrastructure and security.
            </p>
          </div>
          <div className="space-y-4">
            {features.map((feature, i) => (
              <button
                key={i}
                onClick={() => setActiveTab(i)}
                className={`w-full text-left p-6 rounded-3xl border transition-all duration-300 flex items-start gap-6 ${activeTab === i ? 'bg-[#121212] border-[#10b981]/30 border-l-4 border-l-[#10b981]' : 'bg-transparent border-transparent hover:bg-white/5'}`}
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${activeTab === i ? 'bg-[#10b981] text-[#0a0a0a]' : 'bg-white/5 text-white/40'}`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className={`font-bold text-lg mb-1 transition-colors ${activeTab === i ? 'text-white' : 'text-white/40'}`}>{feature.title}</div>
                  <div className={`text-sm leading-relaxed transition-colors ${activeTab === i ? 'text-white/60' : 'text-white/20'}`}>{feature.description}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
        <div className="flex-1">
          <div className="aspect-square bg-[#121212] border border-[#262626] rounded-[48px] overflow-hidden relative shadow-2xl">
             <div className="absolute inset-0 bg-gradient-to-br from-[#10b981]/5 to-transparent" />
             <motion.div
               key={activeTab}
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.5 }}
               className="h-full"
             >
               {features[activeTab].visual}
             </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

const PricingSection = () => {
  return (
    <div className="py-40">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Simple <span className="text-[#10b981]">pricing.</span></h2>
        <p className="text-lg text-white/40 leading-relaxed">Choose the plan that&apos;s right for your team.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {[
          { name: 'Starter', price: '0', features: ['1,000 completions', 'Standard context', 'Community support'] },
          { name: 'Pro', price: '29', highlighted: true, features: ['Unlimited completions', 'Deep context', 'Priority support', 'Advanced security'] },
          { name: 'Enterprise', price: '99', features: ['Custom SSO', 'SLA guarantee', 'Dedicated manager', 'On-premise option'] },
        ].map((plan, i) => (
          <div key={i} className={`relative bg-[#121212] border ${plan.highlighted ? 'border-[#10b981]/30' : 'border-[#262626]'} rounded-[32px] p-10 flex flex-col h-full transition-all duration-300 hover:border-[#10b981]/30`}>
            {plan.highlighted && <div className="absolute inset-0 bg-[#10b981]/5 blur-[60px] rounded-full -z-10" />}
            <div className="flex-1">
              <div className="text-white/40 text-sm font-bold uppercase tracking-widest mb-4">{plan.name}</div>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-5xl font-bold text-white">${plan.price}</span>
                <span className="text-white/40 text-sm">/mo</span>
              </div>
              <ul className="space-y-4 mb-12">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-3 text-[14px] text-white/60">
                    <CheckCircle2 className="w-4 h-4 text-[#10b981]" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <Button className={`w-full py-6 rounded-2xl font-bold text-lg ${plan.highlighted ? 'bg-[#10b981] hover:bg-[#10b981]/90 text-black' : 'bg-white/5 hover:bg-white/10 text-white'}`}>
              Get Started
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}

const IntegrationsSection = () => {
  return (
    <div className="py-40">
      <div className="bg-[#121212] border border-[#262626] rounded-[48px] p-8 md:p-20 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#10b981]/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="relative z-10 text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Works with your <span className="text-[#10b981]">stack.</span></h2>
          <p className="text-white/40 text-lg leading-relaxed">Integrate NextAi with your favorite tools and platforms in seconds.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 relative z-10">
          {[
            { name: 'VS Code', icon: Box },
            { name: 'GitHub', icon: GitBranch },
            { name: 'Slack', icon: Share2 },
            { name: 'AWS', icon: Globe },
            { name: 'Figma', icon: Layout },
            { name: 'Vercel', icon: Zap },
            { name: 'Discord', icon: MessageSquare },
            { name: 'React', icon: Code2 },
            { name: 'Docker', icon: Layers },
            { name: 'Linear', icon: Activity },
            { name: 'Jira', icon: Settings },
            { name: 'Postgres', icon: FileCode }
          ].map((item, i) => (
            <div key={i} className="group flex flex-col items-center justify-center p-8 bg-[#0a0a0a] border border-white/5 rounded-3xl transition-all duration-300 hover:border-[#10b981]/30 hover:scale-[1.05]">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-4 transition-colors group-hover:bg-[#10b981]/10">
                <item.icon className="w-6 h-6 text-white/40 transition-colors group-hover:text-[#10b981]" />
              </div>
              <div className="text-xs font-bold text-white/40 transition-colors group-hover:text-white uppercase tracking-widest">{item.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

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
