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
import { Navbar } from '@/components/Navbar'
import { Testimonial } from '@/components/Testimonial'
import { FAQ } from '@/components/FAQ'
import { FinalCTA } from '@/components/FinalCTA'
import { LogoMarquee } from '@/components/LogoMarquee'
import { FloatingPrompt } from '@/components/FloatingPrompt'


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
      
      {/* Footer */}
      <footer className="relative bg-[#101010] pt-24 pb-12 px-6 md:px-20 rounded-t-[60px] md:rounded-t-[80px] overflow-hidden">
        {/* Decorative Glow */}
        <div className="absolute top-0 right-20 w-64 h-64 bg-[#10b981]/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="container mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
            {/* Brand Column */}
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

            {/* Quick Links */}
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

            {/* Policies */}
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

            {/* Reach Us */}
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
