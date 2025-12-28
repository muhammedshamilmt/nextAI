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
      {/* Abstract Grainy Background */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-[#3a2a1a]"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 30%, #5d4037 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, #8d6e63 0%, transparent 50%),
              radial-gradient(circle at 50% 80%, #4e342e 0%, transparent 60%),
              radial-gradient(circle at 10% 90%, #3e2723 0%, transparent 40%)
            `
          }}
        />
        <div className="absolute inset-0 opacity-[0.15] mix-blend-overlay pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="flex items-center justify-center gap-3 mb-8">
            <span className="text-5xl md:text-7xl font-serif italic text-white/90">Idea</span>
            <span className="text-5xl md:text-7xl font-bold tracking-tight text-white">App</span>
          </div>
          
          <h1 className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed mb-10 font-medium">
            Orchids Studio is the preferred design and development partner <br className="hidden md:block" />
            for teams at the most innovative companies in the world.
          </h1>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button className="bg-white text-black hover:bg-white/90 px-8 py-6 rounded-full text-lg font-bold group">
              Talk to our team
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" className="border-white/20 text-white bg-white/5 hover:bg-white/10 px-8 py-6 rounded-full text-lg font-bold">
              View our work
            </Button>
          </div>
        </motion.div>

        {/* Stats Section - Matching the bottom of the image */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="absolute bottom-12 left-0 right-0 px-6"
        >
          <div className="container mx-auto flex flex-col md:flex-row justify-center items-center gap-12 md:gap-32">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-white mb-1">25+ Fortune 500 Companies</h3>
              <p className="text-white/40 text-sm">Love & trust our team daily</p>
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-white mb-1">#1 rated agency</h3>
              <p className="text-white/40 text-sm">Beating the standard for modern web</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

const ServiceCard = ({ icon: Icon, title, description, features }: any) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="p-8 rounded-[32px] bg-white/[0.03] border border-white/10 backdrop-blur-sm group hover:bg-white/[0.05] transition-all"
  >
    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
      <Icon className="w-7 h-7 text-white" />
    </div>
    <h3 className="text-2xl font-bold text-white mb-4">{title}</h3>
    <p className="text-white/50 leading-relaxed mb-6">{description}</p>
    <ul className="space-y-3">
      {features.map((f: string, i: number) => (
        <li key={i} className="flex items-center gap-2 text-sm text-white/70">
          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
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
    <section className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Expertise</h2>
          <p className="text-white/40 text-lg max-w-2xl mx-auto">
            From concept to deployment, we provide end-to-end solutions that drive real business value.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((s, i) => <ServiceCard key={i} {...s} />)}
        </div>
      </div>
    </section>
  )
}

const ProcessStep = ({ number, title, description }: any) => (
  <div className="relative pl-12 pb-12 last:pb-0 border-l border-white/10 ml-4">
    <div className="absolute left-0 top-0 -translate-x-1/2 w-8 h-8 rounded-full bg-black border border-white/20 flex items-center justify-center text-sm font-bold text-white z-10">
      {number}
    </div>
    <h4 className="text-xl font-bold text-white mb-3">{title}</h4>
    <p className="text-white/40 leading-relaxed">{description}</p>
  </div>
)

const ProcessSection = () => {
  return (
    <section className="py-32 bg-white/[0.01]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-emerald-500 font-bold tracking-widest text-sm uppercase mb-4 block">How we work</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
              A refined process for <br /> exceptional results.
            </h2>
            <div className="mt-12">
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
          <div className="relative">
            <div className="aspect-square rounded-[40px] bg-gradient-to-br from-emerald-500/20 to-blue-500/20 border border-white/10 p-8 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
              <div className="grid grid-cols-2 gap-4 w-full relative z-10">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="aspect-video rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md animate-pulse" />
                ))}
              </div>
            </div>
            {/* Floating element */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -right-10 p-6 rounded-3xl bg-white text-black font-bold shadow-2xl z-20"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center">
                  <CheckCircle2 className="text-white w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-black/50 uppercase tracking-wider">Status</div>
                  <div>Live & Ready</div>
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
    <section className="py-32 px-6">
      <div className="container mx-auto">
        <div className="relative rounded-[48px] overflow-hidden bg-gradient-to-r from-emerald-600 to-blue-600 p-12 md:p-24 text-center">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">
              Ready to build something <span className="italic">extraordinary?</span>
            </h2>
            <p className="text-white/80 text-lg mb-12 leading-relaxed">
              Join the world's most innovative brands. Let's discuss your next project and how we can help you scale.
            </p>
            <Button className="bg-white text-black hover:bg-white/90 px-10 py-8 rounded-full text-xl font-bold shadow-2xl">
              Get Started Now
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
