"use client"

import React, { useState, useRef } from 'react'
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion'
import { 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  Zap,
  ShieldCheck,
  Globe,
  MessageSquare,
  ZapOff,
  Terminal,
  Cpu,
  Layers,
  HelpCircle,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  MapPin,
  Mail,
  Phone,
  ChevronDown,
  X
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Navbar } from '@/components/Navbar'
import { LogoMarquee } from '@/components/LogoMarquee'
import { FAQ } from '@/components/FAQ'
import { FinalCTA } from '@/components/FinalCTA'
import { FloatingPrompt } from '@/components/FloatingPrompt'

const PricingCard = ({ 
  name, 
  price, 
  yearlyPrice, 
  description, 
  features, 
  highlighted, 
  isYearly,
  badge 
}: { 
  name: string, 
  price: string, 
  yearlyPrice: string, 
  description: string, 
  features: string[], 
  highlighted?: boolean, 
  isYearly: boolean,
  badge?: string 
}) => {
  return (
    <div className={`relative group bg-[#121212] border ${highlighted ? 'border-[#10b981]/30' : 'border-[#262626]'} rounded-[32px] p-8 transition-all duration-300 hover:border-[#10b981]/30 flex flex-col h-full`}>
      {highlighted && (
        <div className="absolute inset-0 bg-[#10b981]/5 blur-[80px] rounded-full -z-10" />
      )}
      
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-2">
          <Sparkles className={`w-5 h-5 ${highlighted ? 'text-[#10b981]' : 'text-white/40'}`} />
          <h3 className="text-xl font-bold text-white">{name}</h3>
        </div>
        {badge && (
          <span className="bg-[#10b981]/10 text-[#10b981] text-[10px] font-bold px-3 py-1 rounded-full border border-[#10b981]/20 uppercase tracking-wider">
            {badge}
          </span>
        )}
      </div>

      <div className="mb-8">
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold text-white/40">$</span>
          <motion.span 
            key={isYearly ? 'yearly' : 'monthly'}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl font-bold text-white"
          >
            {isYearly ? yearlyPrice : price}
          </motion.span>
          <span className="text-white/40 text-sm ml-1">/{isYearly ? 'year' : 'month'}</span>
        </div>
        {isYearly && (
          <p className="text-[#10b981] text-[12px] font-bold mt-2">Save 20% with yearly billing</p>
        )}
      </div>

      <p className="text-white/40 text-sm leading-relaxed mb-10">
        {description}
      </p>

      <div className="space-y-4 mb-12 flex-1">
        {features.map((feature, j) => (
          <div key={j} className="flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-[#10b981] shrink-0 mt-0.5" />
            <span className="text-[13px] text-white/80">{feature}</span>
          </div>
        ))}
      </div>

      <Button 
        className={`w-full py-6 rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-300 ${
          highlighted 
            ? 'bg-[#10b981] hover:bg-[#10b981]/90 text-black shadow-[0_0_20px_rgba(16,185,129,0.2)]' 
            : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
        }`}
      >
        Get Started
        <ArrowRight className="w-4 h-4" />
      </Button>
    </div>
  )
}

const FeatureComparisonTable = () => {
  const sections = [
    {
      title: "Core Features",
      features: [
        { name: "AI Code Generation", free: true, pro: true, enterprise: true },
        { name: "Context Awareness", free: "Standard", pro: "Deep", enterprise: "Universal" },
        { name: "Multi-language Support", free: "3 Languages", pro: "All Languages", enterprise: "Custom & All" },
        { name: "IDE Extensions", free: true, pro: true, enterprise: true },
      ]
    },
    {
      title: "Security & Compliance",
      features: [
        { name: "SOC2 Compliance", free: false, pro: true, enterprise: true },
        { name: "Custom SSO", free: false, pro: false, enterprise: true },
        { name: "Data Encryption", free: "Standard", pro: "Advanced", enterprise: "Military Grade" },
        { name: "Audit Logs", free: false, pro: "30 Days", enterprise: "Unlimited" },
      ]
    },
    {
      title: "Support",
      features: [
        { name: "Community Support", free: true, pro: true, enterprise: true },
        { name: "Email Support", free: "48h", pro: "12h", enterprise: "Instant" },
        { name: "Dedicated Manager", free: false, pro: false, enterprise: true },
        { name: "SLA Guarantee", free: false, pro: false, enterprise: "99.99%" },
      ]
    }
  ]

  return (
    <div className="mt-40 max-w-5xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">Compare Features</h2>
        <p className="text-white/40">Choose the plan that's right for your team's growth.</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-white/10">
              <th className="py-8 text-left text-white/40 font-medium text-sm w-1/3">Features</th>
              <th className="py-8 text-center text-white font-bold text-lg">Free</th>
              <th className="py-8 text-center text-[#10b981] font-bold text-lg">Pro</th>
              <th className="py-8 text-center text-white font-bold text-lg">Enterprise</th>
            </tr>
          </thead>
          <tbody>
            {sections.map((section, idx) => (
              <React.Fragment key={idx}>
                <tr className="bg-white/[0.02]">
                  <td colSpan={4} className="py-4 px-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#10b981]">
                    {section.title}
                  </td>
                </tr>
                {section.features.map((feature, fIdx) => (
                  <tr key={fIdx} className="border-b border-white/5 hover:bg-white/[0.01] transition-colors">
                    <td className="py-6 px-4 text-sm text-white/60">{feature.name}</td>
                    <td className="py-6 text-center text-sm">
                      {typeof feature.free === 'boolean' ? (
                        feature.free ? <CheckCircle2 className="w-5 h-5 text-white/20 mx-auto" /> : <X className="w-5 h-5 text-white/5 mx-auto" />
                      ) : (
                        <span className="text-white/40">{feature.free}</span>
                      )}
                    </td>
                    <td className="py-6 text-center text-sm font-medium text-white">
                      {typeof feature.pro === 'boolean' ? (
                        feature.pro ? <CheckCircle2 className="w-5 h-5 text-[#10b981] mx-auto" /> : <X className="w-5 h-5 text-white/5 mx-auto" />
                      ) : (
                        <span className="text-[#10b981]">{feature.pro}</span>
                      )}
                    </td>
                    <td className="py-6 text-center text-sm">
                      {typeof feature.enterprise === 'boolean' ? (
                        feature.enterprise ? <CheckCircle2 className="w-5 h-5 text-white/60 mx-auto" /> : <X className="w-5 h-5 text-white/5 mx-auto" />
                      ) : (
                        <span className="text-white/60">{feature.enterprise}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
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

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false)

  const plans = [
    {
      name: 'Starter',
      price: '0',
      yearlyPrice: '0',
      description: 'Perfect for individual developers and hobbyists just getting started.',
      features: [
        'Up to 1,000 AI completions',
        'Standard context window',
        'Community access',
        'Public project support'
      ]
    },
    {
      name: 'Professional',
      price: '29',
      yearlyPrice: '23',
      description: 'Ideal for power users and small teams seeking advanced AI capabilities.',
      features: [
        'Unlimited AI completions',
        'Deep context awareness',
        'Priority email support',
        'Advanced security controls',
        'Private repository support'
      ],
      highlighted: true,
      badge: 'Popular Choice'
    },
    {
      name: 'Enterprise',
      price: '99',
      yearlyPrice: '79',
      description: 'Custom solutions for large organizations with complex requirements.',
      features: [
        'Everything in Professional',
        'Custom SSO integration',
        'Dedicated support manager',
        'SLA guarantee',
        'On-premise deployment options'
      ]
    }
  ]

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#10b981]/30 overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-48 pb-20 relative px-6">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-[#10b981]/10 border border-[#10b981]/20 px-4 py-1.5 rounded-full mb-8"
          >
            <Sparkles className="w-4 h-4 text-[#10b981]" />
            <span className="text-[13px] font-medium text-[#10b981]">Flexible pricing for everyone</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-bold tracking-tight mb-8"
          >
            Simple, Transparent <br />
            <span className="text-[#10b981]">Pricing</span>
          </motion.h1>
          
          <p className="text-xl text-white/40 max-w-2xl mx-auto mb-16 leading-relaxed">
            Choose the perfect plan for your development needs. No hidden fees, cancel anytime.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mb-20">
            <span className={`text-sm font-medium transition-colors ${!isYearly ? 'text-white' : 'text-white/40'}`}>Monthly</span>
            <button 
              onClick={() => setIsYearly(!isYearly)}
              className="w-14 h-7 bg-white/5 border border-white/10 rounded-full relative p-1 transition-all"
            >
              <motion.div 
                animate={{ x: isYearly ? 28 : 0 }}
                className="w-5 h-5 bg-[#10b981] rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]"
              />
            </button>
            <span className={`text-sm font-medium transition-colors ${isYearly ? 'text-white' : 'text-white/40'}`}>Yearly</span>
            <span className="bg-[#10b981]/10 text-[#10b981] text-[10px] font-bold px-2 py-0.5 rounded-md border border-[#10b981]/20">Save 20%</span>
          </div>

          {/* Pricing Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {plans.map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + (i * 0.1) }}
              >
                <PricingCard {...plan} isYearly={isYearly} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <LogoMarquee />
      <FeatureComparisonTable />
      
      {/* Guarantees Section */}
      <section className="py-40 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: ShieldCheck, title: "Enterprise Grade", desc: "Your code is encrypted and never stored without your explicit permission." },
              { icon: Zap, title: "Lighting Fast", desc: "Experience zero-latency AI completions powered by our distributed GPU cluster." },
              { icon: Globe, title: "Global Scale", desc: "Deployed across 20+ regions worldwide for the fastest experience everywhere." }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                  <item.icon className="w-8 h-8 text-[#10b981]" />
                </div>
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="text-white/40 leading-relaxed text-sm max-w-xs">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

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
