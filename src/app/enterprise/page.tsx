"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { 
  ArrowRight, 
  Code2, 
  Palette, 
  Zap, 
  ShieldCheck, 
  Globe2, 
  Layers,
  Sparkles,
  BarChart4,
  CheckCircle2
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'

const EnterpriseHero = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Abstract Grainy Background - Refined to match image */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-[#120a06]"
          style={{
            backgroundImage: `
              radial-gradient(circle at 75% 40%, rgba(198, 111, 44, 0.4) 0%, transparent 60%),
              radial-gradient(circle at 25% 60%, rgba(139, 94, 60, 0.3) 0%, transparent 60%),
              radial-gradient(circle at 50% 50%, rgba(232, 176, 89, 0.15) 0%, transparent 70%),
              radial-gradient(circle at 90% 10%, rgba(232, 176, 89, 0.2) 0%, transparent 40%)
            `
          }}
        />
        {/* Grain Overlay */}
        <div className="absolute inset-0 opacity-[0.4] mix-blend-overlay pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        {/* Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center justify-center gap-3 mb-10">
            <span className="text-6xl md:text-8xl font-serif italic text-white/95 tracking-tight">Idea</span>
            <span className="text-6xl md:text-8xl font-bold tracking-tighter text-white">App</span>
          </div>
          
          <h1 className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed mb-12 font-light tracking-wide">
            Orchids is the preferred prototyping, design, and development tool <br className="hidden md:block" />
            for teams at the best companies in the world.
          </h1>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button className="bg-white text-black hover:bg-white/90 px-10 py-7 rounded-2xl text-lg font-bold transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.2)]">
              Talk to our team
            </Button>
          </div>
        </motion.div>

        {/* Stats Section - Exact match from image */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1.2 }}
          className="absolute bottom-16 left-0 right-0 px-6"
        >
          <div className="container mx-auto flex flex-col md:flex-row justify-center items-center gap-16 md:gap-40">
            <div className="text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-1 tracking-tight">25+ Fortune 500 Companies</h3>
              <p className="text-white/40 text-sm font-medium">Love & trust our tool daily</p>
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-1 tracking-tight">#1 rated tool</h3>
              <p className="text-white/40 text-sm font-medium">Beating Lovable, Replit, Bolt, v0</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

const ServiceCard = ({ icon: Icon, title, description, features }: any) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="p-10 rounded-[40px] bg-white/[0.02] border border-white/5 backdrop-blur-md group hover:bg-white/[0.04] hover:border-white/10 transition-all duration-500 relative overflow-hidden"
  >
    <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-white/10 transition-all duration-500">
      <Icon className="w-8 h-8 text-white" />
    </div>
    <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">{title}</h3>
    <p className="text-white/40 leading-relaxed mb-8 text-lg">{description}</p>
    <ul className="space-y-4">
      {features.map((f: string, i: number) => (
        <li key={i} className="flex items-center gap-3 text-sm font-medium text-white/60">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/50" />
          {f}
        </li>
      ))}
    </ul>
  </motion.div>
)

const ServicesSection = () => {
  const services = [
    {
      icon: Palette,
      title: "Premium UI/UX Design",
      description: "We craft world-class digital experiences that captivate users and elevate brands to new heights.",
      features: ["Brand Identity", "User Research", "Interactive Prototyping", "Design Systems"]
    },
    {
      icon: Code2,
      title: "Modern Development",
      description: "Engineering robust, scalable applications using the latest technologies like Next.js, AI, and cloud.",
      features: ["Full-stack Apps", "AI Integration", "E-commerce Solutions", "Custom Dashboards"]
    },
    {
      icon: Zap,
      title: "Strategy & Growth",
      description: "Data-driven strategies to help your business scale efficiently and reach global markets.",
      features: ["Market Analysis", "SEO Optimization", "Conversion Focus", "Growth Engineering"]
    }
  ]

  return (
    <section className="py-40 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-24">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-emerald-500 font-bold tracking-[0.2em] text-sm uppercase mb-6 block"
          >
            Capabilities
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tighter"
          >
            End-to-end expertise <br /> for global scale.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/40 text-xl leading-relaxed"
          >
            From concept to deployment, we provide bespoke digital solutions <br className="hidden md:block" /> 
            that drive real business value and exceptional user engagement.
          </motion.p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {services.map((s, i) => <ServiceCard key={i} {...s} />)}
        </div>
      </div>
    </section>
  )
}

const ProcessStep = ({ number, title, description }: any) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    className="relative pl-16 pb-16 last:pb-0 border-l border-white/5 ml-6"
  >
    <div className="absolute left-0 top-0 -translate-x-1/2 w-12 h-12 rounded-full bg-[#0a0a0a] border border-white/10 flex items-center justify-center text-lg font-bold text-white z-10 shadow-2xl">
      {number}
    </div>
    <h4 className="text-2xl font-bold text-white mb-4 tracking-tight">{title}</h4>
    <p className="text-white/40 leading-relaxed text-lg max-w-md">{description}</p>
  </motion.div>
)

const ProcessSection = () => {
  return (
    <section className="py-40 relative overflow-hidden">
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-start">
          <div>
            <span className="text-emerald-500 font-bold tracking-[0.2em] text-sm uppercase mb-6 block">Our Methodology</span>
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-16 tracking-tighter leading-[0.9]">
              A refined process <br /> for the elite.
            </h2>
            <div className="mt-16">
              <ProcessStep 
                number="01" 
                title="Discovery & Strategy" 
                description="We dive deep into your business goals, target audience, and market landscape to build a solid foundation."
              />
              <ProcessStep 
                number="02" 
                title="Design & Experience" 
                description="Our designers create high-fidelity prototypes and visual systems that define your digital presence."
              />
              <ProcessStep 
                number="03" 
                title="Engineering & Launch" 
                description="We build with precision and performance in mind, ensuring a flawless rollout and scalable architecture."
              />
            </div>
          </div>
          <div className="relative sticky top-40">
            <div className="aspect-[4/5] rounded-[60px] bg-gradient-to-br from-white/[0.03] to-white/[0.01] border border-white/5 p-12 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05]" />
              <div className="grid grid-cols-1 gap-8 w-full relative z-10">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-32 rounded-3xl bg-white/[0.03] border border-white/5 backdrop-blur-2xl relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="p-6 flex items-center gap-6">
                      <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 animate-pulse" />
                      <div className="space-y-3 flex-1">
                        <div className="h-3 w-1/2 rounded bg-white/10" />
                        <div className="h-2 w-3/4 rounded bg-white/5" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Floating element */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -right-6 p-8 rounded-[32px] bg-white text-black shadow-[0_30px_60px_rgba(0,0,0,0.5)] z-20 border border-white/10"
            >
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-black flex items-center justify-center">
                  <Sparkles className="text-emerald-400 w-7 h-7" />
                </div>
                <div>
                  <div className="text-xs text-black/40 font-bold uppercase tracking-widest mb-1">Project Status</div>
                  <div className="text-xl font-bold">In Production</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

const FinalCTA = () => {
  return (
    <section className="py-40 px-6">
      <div className="container mx-auto">
        <div className="relative rounded-[64px] overflow-hidden bg-[#120a06] border border-white/5 p-12 md:p-32 text-center">
          <div 
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage: `radial-gradient(circle at 50% 50%, rgba(198, 111, 44, 0.2) 0%, transparent 70%)`
            }}
          />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.15] mix-blend-overlay" />
          <div className="relative z-10 max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-8xl font-bold text-white mb-10 tracking-tighter leading-[0.9]">
              Let's build your <br /> <span className="italic font-serif font-light text-white/80">masterpiece.</span>
            </h2>
            <p className="text-white/50 text-xl md:text-2xl mb-16 leading-relaxed max-w-2xl mx-auto">
              Partner with Orchids Studio to bring your most ambitious ideas to life with world-class design and engineering.
            </p>
            <Button className="bg-white text-black hover:bg-white/90 px-12 py-8 rounded-2xl text-xl font-bold shadow-2xl transition-all hover:scale-105 active:scale-95">
              Start your project
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function EnterprisePage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-emerald-500/30 overflow-x-hidden">
      <Navbar />
      <EnterpriseHero />
      <ServicesSection />
      <ProcessSection />
      <FinalCTA />
      <Footer />
    </main>
  )
}
