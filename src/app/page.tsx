"use client"

import React, { useRef } from 'react'
import { 
  Settings,
  Layout,
  Sparkles,
  Activity,
  Box,
  User,
  Share2,
  ArrowRight,
  CheckCircle2
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Testimonial } from '@/components/Testimonial'
import { FAQ } from '@/components/FAQ'
import { FinalCTA } from '@/components/FinalCTA'
import { FloatingPrompt } from '@/components/FloatingPrompt'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { HeroSection } from '@/components/HeroSection'
import { FeatureBentoGrid } from '@/components/FeatureBentoGrid'
import { motion } from 'framer-motion'

const CaseStudy = () => {
  return (
    <div className="mt-16 rounded-[40px] overflow-hidden border border-white/10 bg-gradient-to-br from-[#0c0c0c] via-[#0c0c0c] to-[#10b981]/5 p-12 relative">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_0%_0%,rgba(16, 185, 129,0.08)_0%,transparent_50%)] pointer-events-none" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
        <div className="lg:col-span-7">
          <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-8">
            Duo-lingo empowers its engineers to be force multipliers for expertise with Autometa AI Code spaces.
          </h2>
          <button className="bg-[#10b981] hover:bg-[#34d399] text-black font-bold text-xs px-6 py-3 rounded-xl transition-all mb-12">
            Read Documentation
          </button>
          
          <div className="flex gap-4">
            <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-[#10b981]/30 hover:bg-[#10b981]/5 transition-all duration-300 group/stat cursor-default">
              <div className="text-3xl font-bold text-white mb-1 group-hover/stat:text-[#10b981] transition-colors">~25%</div>
              <div className="text-[10px] text-white/50 leading-relaxed group-hover/stat:text-white/70 transition-colors">
                increase in developer speed with Autometa Copilot
              </div>
            </div>
            <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-[#10b981]/30 hover:bg-[#10b981]/5 transition-all duration-300 group/stat cursor-default">
              <div className="text-3xl font-bold text-white mb-1 group-hover/stat:text-[#10b981] transition-colors">1m</div>
              <div className="text-[10px] text-white/50 leading-relaxed group-hover/stat:text-white/70 transition-colors">
                set-up time for largest repo with Codespaces
              </div>
            </div>
          </div>
        </div>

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
               <div className="w-8 h-8 rounded-full bg-[#10b981] flex items-center justify-center text-[10px] text-black font-bold">02</div>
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
          <span className="text-[#10b981]">AI-driven coding</span>
        </h2>
      </div>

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
          <div className="p-8 font-mono text-[13px] leading-relaxed flex text-left">
            <div className="text-white/20 pr-6 text-right select-none">
              {Array.from({length: 12}).map((_, i) => <div key={i}>{i + 1}</div>)}
            </div>
            <div className="flex-1">
              <div className="flex gap-2"><span className="text-purple-400">import</span> <span className="text-white">React</span> <span className="text-purple-400"></span> <span className="text-purple-400">from</span> <span className="text-yellow-200">'react'</span><span className="text-white">;</span></div>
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
          <div className="px-8 pb-8">
            <div className="bg-[#171717] border border-white/10 rounded-full py-3 px-6 flex items-center justify-between group/input cursor-pointer hover:border-[#10b981]/30 transition-all duration-300">
              <span className="text-[12px] text-white/30 group-hover/input:text-white/50 transition-colors">Ask me anything...</span>
              <div className="w-6 h-6 bg-[#10b981] rounded-full flex items-center justify-center group-hover/input:scale-110 transition-transform duration-300">
                <ArrowRight className="w-3.5 h-3.5 text-black" />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#10b981]/5 blur-[120px] -z-10" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-16 max-w-6xl mx-auto">
        {features.map((feature, i) => (
          <div key={i} className="group cursor-pointer transition-all duration-300 hover:-translate-y-2">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 bg-white/5 text-white/40 border border-white/10 group-hover:border-[#10b981]/50 group-hover:bg-[#10b981]/10 group-hover:text-[#10b981]`}>
              <feature.icon className="w-6 h-6" />
            </div>
            <h4 className={`text-lg font-bold mb-3 transition-colors duration-300 text-white group-hover:text-[#10b981]`}>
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
      <div className="absolute top-[88px] left-1/2 -translate-x-1/2 w-full max-w-[1000px] flex justify-between px-6 pointer-events-none hidden md:flex">
        <div className="flex flex-col items-center">
          <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-[#10b981]/50 to-transparent" />
          <div className="w-3 h-3 rounded-full bg-[#10b981]/20 border border-[#10b981]/40 blur-[2px]" />
        </div>
        <div className="flex flex-col items-center">
          <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-[#10b981]/50 to-transparent" />
          <div className="w-3 h-3 rounded-full bg-[#10b981]/20 border border-[#10b981]/40 blur-[2px]" />
        </div>
      </div>

      <div className="text-center mb-24 relative z-10">
        <div className="inline-block relative">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-4 px-12">
            Integrating with <br />
            <span className="text-[#10b981]">Top Tools</span>
          </h2>
          <div className="absolute top-1/2 -translate-y-1/2 left-0 w-8 h-[1px] bg-gradient-to-r from-transparent to-[#10b981]/30" />
          <div className="absolute top-1/2 -translate-y-1/2 right-0 w-8 h-[1px] bg-gradient-to-l from-transparent to-[#10b981]/30" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {plans.map((plan, i) => (
          <div 
            key={i}
            className={`relative group bg-[#121212] border ${plan.active ? 'border-[#10b981]/30' : 'border-[#262626]'} rounded-[32px] p-8 transition-all duration-300 hover:border-[#10b981]/30 flex flex-col`}
          >
            {plan.active && (
              <div className="absolute inset-0 bg-[#10b981]/5 blur-[80px] rounded-full -z-10" />
            )}
            
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-white/40" />
                <h3 className="text-xl font-bold text-white">{plan.name}</h3>
              </div>
              {plan.badge && (
                <span className="bg-[#10b981]/10 text-[#10b981] text-[10px] font-bold px-3 py-1 rounded-full border border-[#10b981]/20">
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
                  <CheckCircle2 className="w-4 h-4 text-[#10b981]" />
                  <span className="text-[13px] text-white/80">{feature}</span>
                </div>
              ))}
            </div>

            <Button 
              className={`w-full py-6 rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-300 ${
                plan.active 
                  ? 'bg-[#10b981] hover:bg-[#10b981]/90 text-black' 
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
  return (
    <div className="mt-40 relative py-20 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#10b981]/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="text-center mb-20 relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
          Integrating with <br />
          <span className="text-[#10b981]">Top Tools</span>
        </h2>
      </div>

      <div className="relative w-full overflow-hidden flex flex-col gap-6 mask-marquee">
        <div className="flex w-fit gap-6 animate-marquee-slow">
          {Array.from({ length: 2 }).map((_, i) => (
             <React.Fragment key={i}>
                {[
                  { name: 'HTML5', color: 'text-orange-500' },
                  { name: 'Python', color: 'text-blue-400' },
                  { name: 'VS Code', color: 'text-blue-500' },
                  { name: 'Java', color: 'text-red-400' },
                  { name: 'Ruby', color: 'text-red-600', active: true },
                  { name: 'React', color: 'text-cyan-400' },
                  { name: 'Vercel', color: 'text-white' },
                  { name: 'PHP', color: 'text-indigo-400' },
                  { name: 'WordPress', color: 'text-blue-600' },
                ].map((tool, j) => (
                  <div
                    key={j}
                    className={`w-20 h-20 md:w-24 md:h-24 rounded-2xl border border-white/5 bg-white/[0.02] flex items-center justify-center group cursor-pointer transition-all duration-500 shrink-0 ${tool.active ? 'border-[#10b981]/30 bg-[#10b981]/5 shadow-[0_0_30px_rgba(16, 185, 129,0.1)]' : 'hover:border-white/20 hover:bg-white/[0.05]'}`}
                  >
                    <div className={`w-6 h-6 md:w-8 md:h-8 opacity-40 group-hover:opacity-100 transition-opacity duration-300 ${tool.color} flex items-center justify-center font-bold text-[10px] md:text-[12px] tracking-tighter`}>
                      {tool.name}
                    </div>
                  </div>
                ))}
             </React.Fragment>
          ))}
        </div>

        <div className="flex w-fit gap-6 animate-marquee-reverse-slow">
          {Array.from({ length: 2 }).map((_, i) => (
             <React.Fragment key={i}>
                {[
                  { name: 'JS', color: 'text-yellow-400' },
                  { name: 'Ruby', color: 'text-red-500' },
                  { name: 'Java', color: 'text-orange-600' },
                  { name: 'C++', color: 'text-blue-700', active: true },
                  { name: 'React', color: 'text-cyan-500' },
                  { name: 'Kotlin', color: 'text-purple-500' },
                  { name: 'Swift', color: 'text-orange-600' },
                  { name: 'Adobe', color: 'text-red-500' },
                  { name: 'GitHub', color: 'text-white' },
                ].map((tool, j) => (
                  <div
                    key={j}
                    className={`w-20 h-20 md:w-24 md:h-24 rounded-2xl border border-white/5 bg-white/[0.02] flex items-center justify-center group cursor-pointer transition-all duration-500 shrink-0 ${tool.active ? 'border-[#10b981]/30 bg-[#10b981]/5 shadow-[0_0_30px_rgba(16, 185, 129,0.1)]' : 'hover:border-white/20 hover:bg-white/[0.05]'}`}
                  >
                    <div className={`w-6 h-6 md:w-8 md:h-8 opacity-40 group-hover:opacity-100 transition-opacity duration-300 ${tool.color} flex items-center justify-center font-bold text-[10px] md:text-[12px] tracking-tighter`}>
                      {tool.name}
                    </div>
                  </div>
                ))}
             </React.Fragment>
          ))}
        </div>
      </div>
      <div className="mt-20 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
    </div>
  )
}

export default function Page() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#10b981]/30 overflow-x-hidden">
      <Navbar />
      <HeroSection />

      <section className="py-40 relative px-6 overflow-hidden">
        <div className="container mx-auto">
          <FeatureBentoGrid />
          <CaseStudy />
          <FeatureShowcase />
          <PricingSection />
          <IntegrationsSection />
        </div>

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
