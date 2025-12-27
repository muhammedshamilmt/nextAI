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
import { Testimonial } from '@/components/Testimonial'
import { FAQ } from '@/components/FAQ'
import { FinalCTA } from '@/components/FinalCTA'

const TopBanner = () => (
  <div className="w-full bg-[#bef264] py-2 text-center relative overflow-hidden">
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
              <div className="w-2.5 h-2.5 rounded-full bg-[#bef264]/20" />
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
            <div className="w-6 h-6 bg-[#bef264]/10 rounded flex items-center justify-center">
              <Terminal className="w-4 h-4 text-[#bef264]" />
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
                  className={`px-4 py-2.5 text-[12px] flex items-center gap-2 border-r border-[#262626] ${i === 0 ? 'bg-[#0a0a0a] text-[#bef264] border-t-2 border-t-[#bef264]' : 'text-white/40'}`}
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
                  <div className="text-[#bef264]">&lt;!DOCTYPE html&gt;</div>
                  <div className="text-[#bef264]">&lt;html lang=&quot;en&quot;&gt;</div>
                  <div className="text-[#bef264]">&lt;head&gt;</div>
                  <div className="pl-4">
                    <div className="text-white/40">&lt;meta charset=&quot;UTF-8&quot;&gt;</div>
                    <div className="text-white/40">&lt;meta name=&quot;viewport&quot; content=&quot;...&quot;&gt;</div>
                    <div className="text-white/40">&lt;title&gt;Image Upload&lt;/title&gt;</div>
                    <div className="text-[#bef264]">&lt;style&gt;</div>
                    <div className="pl-4">
                      <div className="text-[#3b82f6]">#preview &#123;</div>
                      <div className="pl-4 text-white/60">
                        max-width: 300px;<br/>
                        margin-top: 20px;<br/>
                        display: none;
                      </div>
                      <div className="text-[#3b82f6]">&#125;</div>
                    </div>
                    <div className="text-[#bef264]">&lt;/style&gt;</div>
                  </div>
                  <div className="text-[#bef264]">&lt;/head&gt;</div>
                  <div className="text-[#bef264]">&lt;body&gt;</div>
                  <div className="pl-4">
                    <div className="text-white/60">&lt;h1&gt;Upload an Image&lt;/h1&gt;</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-auto border-t border-[#262626] p-4 bg-[#121212]/50 flex items-center justify-between">
              <div className="text-[12px] text-white/40 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#bef264]" />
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
            <div className="w-10 h-10 rounded-lg bg-[#bef264]/20 flex items-center justify-center">
              <Terminal className="w-5 h-5 text-[#bef264]" />
            </div>
            <div>
              <p className="text-[13px] text-white font-medium">Cost-effective solution to generate text in seconds</p>
              <p className="text-[11px] text-white/40">and increasing your conversion rate.</p>
            </div>
          </div>
          <Button className="bg-[#bef264] hover:bg-[#bef264]/90 text-[#0a0a0a] font-bold px-6 py-5 rounded-lg flex items-center gap-2">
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
      className={`relative group bg-[#121212] border border-[#262626] rounded-3xl overflow-hidden p-8 flex flex-col transition-all duration-300 hover:border-[#bef264]/30 ${className}`}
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
        className="md:col-span-7 min-h-[480px] bg-gradient-to-b from-[#121212] to-[#bef264]/5"
        title="Create scripts and links"
        description="Effortlessly generate and apply scripts to your website or share links with customers."
      >
        <div className="relative h-full flex flex-col items-center justify-center pt-8">
          <div className="absolute top-0 left-0 w-12 h-12 rounded-full bg-[#bef264]/10 flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-[#bef264]" />
          </div>
          <div className="w-full bg-[#0a0a0a] border border-[#262626] rounded-xl overflow-hidden shadow-2xl transform transition-transform duration-500 group-hover:scale-[1.02]">
             <div className="bg-[#121212] border-b border-[#262626] px-3 py-2 flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-red-500/20" />
                <div className="w-2 h-2 rounded-full bg-yellow-500/20" />
                <div className="w-2 h-2 rounded-full bg-green-500/20" />
                <span className="ml-4 text-[10px] text-white/20 font-mono tracking-widest">badge.scss</span>
             </div>
             <div className="p-6 font-mono text-[12px] leading-relaxed">
                <div className="flex gap-4">
                  <div className="text-white/20 select-none text-right w-4">
                    {Array.from({length: 8}).map((_, i) => <div key={i}>{i + 1}</div>)}
                  </div>
                  <div className="flex-1 space-y-1">
                    <div><span className="text-[#bef264]">.badge</span> &#123;</div>
                    <div className="pl-4 text-white/60">--bs-badge-border-radius: <span className="text-[#3b82f6]">0.15rem</span>;</div>
                    <div className="pl-4 text-white/60">--bs-badge-font-weight: <span className="text-[#3b82f6]">500</span>;</div>
                    <div className="pl-4 text-white/60">--bs-badge-padding-x: <span className="text-[#3b82f6]">0.5rem</span>;</div>
                    <div className="pl-4 text-white/60">--bs-badge-padding-y: <span className="text-[#3b82f6]">0.25rem</span>;</div>
                    <div>&#125;</div>
                    <div className="mt-4"><span className="text-[#bef264]">display</span>: <span className="text-[#3b82f6]">inline-flex</span>;</div>
                    <div><span className="text-[#bef264]">align-items</span>: <span className="text-[#3b82f6]">center</span>;</div>
                  </div>
                </div>
             </div>
          </div>
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[80%] bg-[#bef264]/20 backdrop-blur-md border border-[#bef264]/30 rounded-full py-2 px-6 flex items-center justify-between">
            <span className="text-[11px] text-[#bef264] font-medium tracking-tight">Generating script...</span>
            <div className="w-4 h-4 rounded-full border-2 border-[#bef264] border-t-transparent animate-spin" />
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
          <div className="w-24 h-24 rounded-3xl bg-[#0a0a0a] border border-[#262626] flex items-center justify-center relative z-10 shadow-xl group-hover:border-[#bef264]/40 transition-colors">
             <div className="w-12 h-12 bg-[#bef264] rounded-lg flex items-center justify-center rotate-45">
                <div className="rotate-[-45deg] text-[#0a0a0a]">
                   <Activity className="w-6 h-6" />
                </div>
             </div>
          </div>
          {/* Animated Glow Squares */}
          <div className="absolute inset-0 flex items-center justify-center opacity-40">
            <div className="w-48 h-48 border border-[#bef264]/20 rounded-3xl rotate-12 animate-pulse" />
            <div className="w-40 h-40 border border-[#bef264]/10 rounded-3xl -rotate-12" />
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
                 <tool.icon className="w-3.5 h-3.5 text-[#bef264]" />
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
              <div className={`w-3 h-3 rounded-full border-2 ${item.active ? 'bg-[#bef264] border-[#bef264]' : 'border-white/10'}`} />
              <div className={`px-4 py-2 rounded-full border text-[12px] font-medium ${item.active ? 'bg-[#bef264]/10 border-[#bef264]/30 text-white' : 'bg-transparent border-white/5 text-white/20'}`}>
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
          <div className="w-full h-full bg-gradient-to-t from-[#bef264]/10 to-transparent absolute bottom-0" />
          <svg className="w-full h-32 text-[#bef264]" viewBox="0 0 400 100">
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
              <p className="text-[10px] text-[#bef264]">+ 120 errors found</p>
            </div>
          </div>
        </div>
      </BentoCard>
    </div>
  )
}

const CaseStudy = () => {
  return (
    <div className="mt-16 rounded-[40px] overflow-hidden border border-white/10 bg-gradient-to-br from-[#0c0c0c] via-[#0c0c0c] to-[#bef264]/5 p-12 relative">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_0%_0%,rgba(190,242,100,0.08)_0%,transparent_50%)] pointer-events-none" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
        {/* Left Side */}
        <div className="lg:col-span-7">
          <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-8">
            Duo-lingo empowers its engineers to be force multipliers for expertise with Autometa AI Code spaces.
          </h2>
          <button className="bg-[#bef264] hover:bg-[#d9ff96] text-black font-bold text-xs px-6 py-3 rounded-xl transition-all mb-12">
            Read Documentation
          </button>
          
          <div className="flex gap-4">
            <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-[#bef264]/30 hover:bg-[#bef264]/5 transition-all duration-300 group/stat cursor-default">
              <div className="text-3xl font-bold text-white mb-1 group-hover/stat:text-[#bef264] transition-colors">~25%</div>
              <div className="text-[10px] text-white/50 leading-relaxed group-hover/stat:text-white/70 transition-colors">
                increase in developer speed with Autometa Copilot
              </div>
            </div>
            <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-[#bef264]/30 hover:bg-[#bef264]/5 transition-all duration-300 group/stat cursor-default">
              <div className="text-3xl font-bold text-white mb-1 group-hover/stat:text-[#bef264] transition-colors">1m</div>
              <div className="text-[10px] text-white/50 leading-relaxed group-hover/stat:text-white/70 transition-colors">
                set-up time for largest repo with Codespaces
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Process/Problem-Solution */}
        <div className="lg:col-span-5 flex flex-col justify-center gap-10">
          <div className="flex gap-6">
            <div className="flex flex-col items-center gap-2">
               <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-[10px] text-white/40">01</div>
               <div className="flex-1 w-[1px] bg-white/10" />
            </div>
            <div className="pb-8">
              <h4 className="text-white font-bold text-sm mb-2">Problem</h4>
              <p className="text-white/40 text-[11px] leading-relaxed">
                Inconsistent standards and workflows limited developer mobility and efficiency, limiting Duolingo's ability to expand its content and deliver on its core mission.
              </p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="flex flex-col items-center gap-2">
               <div className="w-8 h-8 rounded-full bg-[#bef264] flex items-center justify-center text-[10px] text-black font-bold">02</div>
               <div className="flex-1 w-[1px] bg-white/10" />
            </div>
            <div className="pb-8">
              <h4 className="text-white font-bold text-sm mb-2">Solution</h4>
              <p className="text-white/40 text-[11px] leading-relaxed">
                Autometa Copilot, Codespaces, and custom API integrations enforce code consistency, accelerate developer speed, and remove the barriers.
              </p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="flex flex-col items-center gap-2">
               <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-[10px] text-white/40">03</div>
            </div>
            <div>
              <h4 className="text-white font-bold text-sm mb-2">For Developers</h4>
              <p className="text-white/40 text-[11px] leading-relaxed">
                Our team has the expertise to help you achieve your visual content goals.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const FeatureShowcase = () => {
  const features = [
    {
      title: "Advance Dashboard",
      description: "Create AI images that visualize a product or idea, draft a creative concept, or push the limits of what's possible.",
      icon: Settings
    },
      {
        title: "Customizable",
        description: "Create AI images that visualize a product or idea, draft a creative concept, or push the limits of what's possible.",
        icon: Layout
      },
    {
      title: "Scalable",
      description: "Create AI images lets you add to, replace, or edit your image with a short written prompt.",
      icon: Activity
    },
    {
      title: "Magic Edit",
      description: "Create AI images lets you add to, replace, or edit your image with a short written prompt.",
      icon: Sparkles
    },
    {
      title: "Advance Dashboard",
      description: "Create AI images that visualize a product or idea, draft a creative concept, or push the limits of what's possible.",
      icon: Settings
    },
    {
      title: "Modular",
      description: "Create AI images that visualize a product or idea, draft a creative concept, or push the limits of what's possible.",
      icon: Box
    },
    {
      title: "Always in Sync",
      description: "Create AI images lets you add to, replace, or edit your image with a short written prompt.",
      icon: Activity
    },
    {
      title: "Work with Team",
      description: "Create AI images lets you add to, replace, or edit your image with a short written prompt.",
      icon: User
    }
  ]

  return (
    <div className="mt-32">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          Unlock the full power of <br />
          <span className="text-[#bef264]">AI-driven coding</span>
        </h2>
      </div>

      {/* Code Preview Frame */}
      <div className="max-w-5xl mx-auto mb-24 relative">
        <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden shadow-2xl relative z-10">
          <div className="bg-[#121212] px-4 py-3 border-b border-white/10 flex items-center justify-between">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/20" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/20" />
            </div>
            <div className="text-[11px] text-white/20 font-mono">svg.file upload code</div>
            <div className="w-4 h-4 text-white/20">
               <Share2 className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="p-8 font-mono text-[13px] leading-relaxed flex">
            <div className="text-white/20 pr-6 text-right select-none">
              {Array.from({length: 12}).map((_, i) => <div key={i}>{i + 1}</div>)}
            </div>
            <div className="flex-1">
              <div className="flex gap-2"><span className="text-purple-400">import</span> <span className="text-white">React</span> <span className="text-purple-400">from</span> <span className="text-yellow-200">'react'</span><span className="text-white">;</span></div>
              <div className="mt-2 text-white/40">// ...</div>
              <div className="mt-2"><span className="text-purple-400">const</span> <span className="text-blue-400">InlineSvg</span> <span className="text-white">= () =&gt; &#123;</span></div>
              <div className="pl-4"><span className="text-purple-400">return</span> <span className="text-white">(</span></div>
              <div className="pl-8 text-green-400">&lt;svg</div>
              <div className="pl-12">
                <span className="text-blue-300">xmlns</span><span className="text-white">=</span><span className="text-yellow-200">"http://www.w3.org/2000/svg"</span><br/>
                <span className="text-blue-300">viewBox</span><span className="text-white">=</span><span className="text-yellow-200">"0 0 100 100"</span><br/>
                <span className="text-blue-300">width</span><span className="text-white">=</span><span className="text-yellow-200">"100"</span><br/>
                <span className="text-blue-300">height</span><span className="text-white">=</span><span className="text-yellow-200">"100"</span>
              </div>
              <div className="pl-8 text-green-400">&gt;</div>
              <div className="pl-12 text-white/40">&lt;circle cx="50" cy="50" r="40" stroke="black" strokeWidth="3" fill="red" /&gt;</div>
              <div className="pl-8 text-green-400">&lt;/svg&gt;</div>
              <div className="pl-4 text-white">);</div>
              <div className="text-white">&#125;</div>
            </div>
          </div>
          {/* Ask me anything bar */}
          <div className="px-8 pb-8">
            <div className="bg-[#171717] border border-white/10 rounded-full py-3 px-6 flex items-center justify-between group/input cursor-pointer hover:border-[#bef264]/30 transition-all duration-300">
              <span className="text-[12px] text-white/30 group-hover/input:text-white/50 transition-colors">Ask me anything...</span>
              <div className="w-6 h-6 bg-[#bef264] rounded-full flex items-center justify-center group-hover/input:scale-110 transition-transform duration-300">
                <ArrowRight className="w-3.5 h-3.5 text-black" />
              </div>
            </div>
          </div>
        </div>
        {/* Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#bef264]/5 blur-[120px] -z-10" />
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-16 max-w-6xl mx-auto">
        {features.map((feature, i) => (
          <div key={i} className="group cursor-pointer transition-all duration-300 hover:-translate-y-2">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 ${feature.active ? 'bg-[#bef264] text-black shadow-[0_0_20px_rgba(190,242,100,0.3)]' : 'bg-white/5 text-white/40 border border-white/10 group-hover:border-[#bef264]/50 group-hover:bg-[#bef264]/10 group-hover:text-[#bef264]'}`}>
              <feature.icon className="w-6 h-6" />
            </div>
            <h4 className={`text-lg font-bold mb-3 transition-colors duration-300 ${feature.active ? 'text-[#bef264]' : 'text-white group-hover:text-[#bef264]'}`}>
              {feature.title}
            </h4>
            <p className="text-[13px] text-white/40 leading-relaxed font-medium transition-colors duration-300 group-hover:text-white/70">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

const PricingSection = () => {
  const plans = [
    {
      name: 'Basic',
      price: '19',
      description: 'For organizations ready to improve engineering velocity, code quality, and developer experience.',
      features: ['Api Access', 'User Analytics', '2 Languages', 'Multi-Currency Support'],
      active: false
    },
    {
      name: 'Spellar Pro',
      price: '50',
      description: 'For organizations ready to improve engineering velocity, code quality, and developer experience.',
      features: ['Api Access', 'User Analytics', '2 Languages', 'Multi-Currency Support', '1 CMS collection'],
      active: true,
      badge: 'Most Popular'
    },
    {
      name: 'Enterprise',
      price: '99',
      description: 'For organizations ready to improve engineering velocity, code quality, and developer experience.',
      features: ['Api Access', 'User Analytics', '2 Languages', 'Multi-Currency Support'],
      active: false
    }
  ]

  return (
    <div className="mt-40 relative py-20">
      {/* Decorative side lines for title */}
      <div className="absolute top-[88px] left-1/2 -translate-x-1/2 w-full max-w-[1000px] flex justify-between px-6 pointer-events-none hidden md:flex">
        <div className="flex flex-col items-center">
          <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-[#bef264]/50 to-transparent" />
          <div className="w-3 h-3 rounded-full bg-[#bef264]/20 border border-[#bef264]/40 blur-[2px]" />
        </div>
        <div className="flex flex-col items-center">
          <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-[#bef264]/50 to-transparent" />
          <div className="w-3 h-3 rounded-full bg-[#bef264]/20 border border-[#bef264]/40 blur-[2px]" />
        </div>
      </div>

      <div className="text-center mb-24 relative z-10">
        <div className="inline-block relative">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-4 px-12">
            Integrating with <br />
            <span className="text-[#bef264]">Top Tools</span>
          </h2>
          {/* Subtle horizontal lines for the frame effect */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 w-8 h-[1px] bg-gradient-to-r from-transparent to-[#bef264]/30" />
          <div className="absolute top-1/2 -translate-y-1/2 right-0 w-8 h-[1px] bg-gradient-to-l from-transparent to-[#bef264]/30" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {plans.map((plan, i) => (
          <div 
            key={i}
            className={`relative group bg-[#121212] border ${plan.active ? 'border-[#bef264]/30' : 'border-[#262626]'} rounded-[32px] p-8 transition-all duration-300 hover:border-[#bef264]/30 flex flex-col`}
          >
            {plan.active && (
              <div className="absolute inset-0 bg-[#bef264]/5 blur-[80px] rounded-full -z-10" />
            )}
            
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-white/40" />
                <h3 className="text-xl font-bold text-white">{plan.name}</h3>
              </div>
              {plan.badge && (
                <span className="bg-[#bef264]/10 text-[#bef264] text-[10px] font-bold px-3 py-1 rounded-full border border-[#bef264]/20">
                  {plan.badge}
                </span>
              )}
            </div>

            <div className="mb-8">
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-white/40">$</span>
                <span className="text-6xl font-bold text-white">{plan.price}</span>
                <span className="text-white/40 text-sm ml-1">/month</span>
              </div>
            </div>

            <p className="text-white/40 text-sm leading-relaxed mb-10">
              {plan.description}
            </p>

            <div className="space-y-4 mb-12 flex-1">
              {plan.features.map((feature, j) => (
                <div key={j} className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#bef264]" />
                  <span className="text-[13px] text-white/80">{feature}</span>
                </div>
              ))}
            </div>

            <Button 
              className={`w-full py-6 rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-300 ${
                plan.active 
                  ? 'bg-[#bef264] hover:bg-[#bef264]/90 text-black' 
                  : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
              }`}
            >
              Buy Now
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}

const IntegrationsSection = () => {
  const tools = [
    { name: 'HTML5', color: 'text-orange-500' },
    { name: 'Python', color: 'text-blue-400' },
    { name: 'VS Code', color: 'text-blue-500' },
    { name: 'Java', color: 'text-red-400' },
    { name: 'Ruby', color: 'text-red-600', active: true },
    { name: 'React', color: 'text-cyan-400' },
    { name: 'Vercel', color: 'text-white' },
    { name: 'PHP', color: 'text-indigo-400' },
    { name: 'WordPress', color: 'text-blue-600' },
    { name: 'JS', color: 'text-yellow-400' },
    { name: 'Ruby', color: 'text-red-500' },
    { name: 'Java', color: 'text-orange-600' },
    { name: 'C++', color: 'text-blue-700', active: true },
    { name: 'React', color: 'text-cyan-500' },
    { name: 'Kotlin', color: 'text-purple-500' },
    { name: 'Swift', color: 'text-orange-600' },
    { name: 'Adobe', color: 'text-red-500' },
    { name: 'GitHub', color: 'text-white' },
  ]

  const row1 = [...tools.slice(0, 9), ...tools.slice(0, 9)]
  const row2 = [...tools.slice(9), ...tools.slice(9)]

  return (
    <div className="mt-40 relative py-20 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#bef264]/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="text-center mb-20 relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
          Integrating with <br />
          <span className="text-[#bef264]">Top Tools</span>
        </h2>
      </div>

      <div className="relative w-full overflow-hidden flex flex-col gap-6 mask-marquee">
        {/* Row 1: Left to Right */}
        <div className="flex w-fit gap-6 animate-marquee-slow">
          {row1.map((tool, i) => (
            <div
              key={i}
              className={`w-20 h-20 md:w-24 md:h-24 rounded-2xl border border-white/5 bg-white/[0.02] flex items-center justify-center group cursor-pointer transition-all duration-500 shrink-0 ${tool.active ? 'border-[#bef264]/30 bg-[#bef264]/5 shadow-[0_0_30px_rgba(190,242,100,0.1)]' : 'hover:border-white/20 hover:bg-white/[0.05]'}`}
            >
              <div className={`w-6 h-6 md:w-8 md:h-8 opacity-40 group-hover:opacity-100 transition-opacity duration-300 ${tool.color} flex items-center justify-center`}>
                <div className="w-full h-full flex items-center justify-center font-bold text-[10px] md:text-[12px] tracking-tighter">
                  {tool.name === 'HTML5' && <Globe className="w-5 h-5" />}
                  {tool.name === 'Python' && <Terminal className="w-5 h-5" />}
                  {tool.name === 'VS Code' && <Code2 className="w-5 h-5" />}
                  {tool.name === 'Java' && <Cpu className="w-5 h-5" />}
                  {tool.name === 'Ruby' && <Sparkles className="w-5 h-5" />}
                  {tool.name === 'React' && <Share2 className="w-5 h-5" />}
                  {tool.name === 'Vercel' && <Box className="w-5 h-5" />}
                  {tool.name === 'PHP' && <Layers className="w-5 h-5" />}
                  {tool.name === 'WordPress' && <Globe className="w-5 h-5" />}
                  {tool.name === 'JS' && <Zap className="w-5 h-5" />}
                  {tool.name === 'C++' && <Code2 className="w-5 h-5" />}
                  {tool.name === 'Kotlin' && <Activity className="w-5 h-5" />}
                  {tool.name === 'Swift' && <Zap className="w-5 h-5" />}
                  {tool.name === 'Adobe' && <Layers className="w-5 h-5" />}
                  {tool.name === 'GitHub' && <GitBranch className="w-5 h-5" />}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Row 2: Right to Left */}
        <div className="flex w-fit gap-6 animate-marquee-reverse-slow">
          {row2.map((tool, i) => (
            <div
              key={i}
              className={`w-20 h-20 md:w-24 md:h-24 rounded-2xl border border-white/5 bg-white/[0.02] flex items-center justify-center group cursor-pointer transition-all duration-500 shrink-0 ${tool.active ? 'border-[#bef264]/30 bg-[#bef264]/5 shadow-[0_0_30px_rgba(190,242,100,0.1)]' : 'hover:border-white/20 hover:bg-white/[0.05]'}`}
            >
              <div className={`w-6 h-6 md:w-8 md:h-8 opacity-40 group-hover:opacity-100 transition-opacity duration-300 ${tool.color} flex items-center justify-center`}>
                <div className="w-full h-full flex items-center justify-center font-bold text-[10px] md:text-[12px] tracking-tighter">
                  {tool.name === 'HTML5' && <Globe className="w-5 h-5" />}
                  {tool.name === 'Python' && <Terminal className="w-5 h-5" />}
                  {tool.name === 'VS Code' && <Code2 className="w-5 h-5" />}
                  {tool.name === 'Java' && <Cpu className="w-5 h-5" />}
                  {tool.name === 'Ruby' && <Sparkles className="w-5 h-5" />}
                  {tool.name === 'React' && <Share2 className="w-5 h-5" />}
                  {tool.name === 'Vercel' && <Box className="w-5 h-5" />}
                  {tool.name === 'PHP' && <Layers className="w-5 h-5" />}
                  {tool.name === 'WordPress' && <Globe className="w-5 h-5" />}
                  {tool.name === 'JS' && <Zap className="w-5 h-5" />}
                  {tool.name === 'C++' && <Code2 className="w-5 h-5" />}
                  {tool.name === 'Kotlin' && <Activity className="w-5 h-5" />}
                  {tool.name === 'Swift' && <Zap className="w-5 h-5" />}
                  {tool.name === 'Adobe' && <Layers className="w-5 h-5" />}
                  {tool.name === 'GitHub' && <GitBranch className="w-5 h-5" />}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Decorative reflection lines */}
      <div className="mt-20 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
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
      {/* Keeping this div and hook to maintain React hook consistency during hot-reload */}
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
          className="text-[20vw] font-black leading-none tracking-tighter text-[#bef264] select-none text-center absolute inset-0 z-20 pointer-events-none"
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

export default function Page() {

  const containerRef = useRef<HTMLDivElement>(null)
  
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#bef264]/30 overflow-x-hidden">
      <TopBanner />
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-40 pb-20 relative">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-[#bef264]/10 border border-[#bef264]/20 px-4 py-1.5 rounded-full mb-8"
          >
            <Sparkles className="w-4 h-4 text-[#bef264]" />
            <span className="text-[13px] font-medium text-[#bef264]">Automate AI Code Generator</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-[68px] font-light tracking-tight max-w-[900px] mx-auto mb-10 leading-[1.1] text-white"
          >
            The world&apos;s most widely adopted <br />
            <span className="text-[#bef264]">
              AI developer tool.
            </span>
          </motion.h1>

          <CodeEditor />
          <LogoSection />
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
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-[#bef264]/5 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#bef264]/5 rounded-full blur-[150px] -z-10" />
      </section>

      <Testimonial />
      <FAQ />
      <FinalCTA />
      
      {/* Footer */}
      <footer className="relative bg-[#101010] pt-24 pb-12 px-6 md:px-20 rounded-t-[60px] md:rounded-t-[80px] overflow-hidden">
        {/* Decorative Glow */}
        <div className="absolute top-0 right-20 w-64 h-64 bg-[#bef264]/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="container mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
            {/* Brand Column */}
            <div className="space-y-8">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 flex items-center justify-center">
                  <div className="w-6 h-6 border-2 border-[#bef264] rounded-full flex items-center justify-center">
                    <div className="w-3 h-3 bg-[#bef264] rounded-full" />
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
                      className="w-10 h-10 rounded-full bg-[#bef264]/10 border border-[#bef264]/20 flex items-center justify-center text-[#bef264] hover:bg-[#bef264] hover:text-[#0a0a0a] transition-all duration-300 hover:scale-110"
                    >
                      <social.icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-white font-bold mb-8 text-sm uppercase tracking-widest">Quick Links</h3>
              <ul className="space-y-4">
                {['About us', 'Competencies', 'Certification Process', 'Accreditation'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-white/50 hover:text-[#bef264] transition-colors text-sm font-medium">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Policies */}
            <div>
              <h3 className="text-white font-bold mb-8 text-sm uppercase tracking-widest">Policies & Resources</h3>
              <ul className="space-y-4">
                {['Impartiality Policy', 'Certification Policy', 'Use Of The AI Mark', 'Sitemap'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-white/50 hover:text-[#bef264] transition-colors text-sm font-medium">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Reach Us */}
            <div>
              <h3 className="text-white font-bold mb-8 text-sm uppercase tracking-widest">Reach us</h3>
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <MapPin className="w-5 h-5 text-[#bef264] shrink-0 mt-0.5" />
                  <p className="text-white/50 text-sm leading-relaxed">
                    213-4, Tech Hub Bldg,<br />
                    Innovation Street 2,<br />
                    San Francisco, CA, USA
                  </p>
                </div>
                <div className="flex gap-4 items-center">
                  <Mail className="w-5 h-5 text-[#bef264] shrink-0" />
                  <a href="mailto:hello@nextai.com" className="text-white/50 hover:text-[#bef264] transition-colors text-sm">
                    hello@nextai.com
                  </a>
                </div>
                <div className="space-y-3">
                  <div className="flex gap-4 items-center">
                    <Phone className="w-5 h-5 text-[#bef264] shrink-0" />
                    <a href="tel:+15551234567" className="text-white/50 hover:text-[#bef264] transition-colors text-sm">
                      +1 (555) 123 4567
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Large Hero Text Integration */}
          <div className="relative border-t border-white/5 pt-12 -mx-6 md:-mx-20 overflow-hidden group/footer">
             <FooterSpotlightText />
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-white/40 text-[12px] font-medium tracking-wide">
              Copyright © 2025 NextAi. All rights reserved.
            </p>
            <div className="flex gap-8">
              {['Terms Of Use', 'Privacy Policy', 'Licensing'].map((item) => (
                <a key={item} href="#" className="text-white/40 hover:text-[#bef264] transition-colors text-[12px] font-medium tracking-wide">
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
