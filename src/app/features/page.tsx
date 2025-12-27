"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { 
  Sparkles, 
  Rocket,
  FileCode,
  Lock,
  MessageSquare,
  BarChart3,
  Settings,
  CheckCircle2,
  Cpu,
  RefreshCw,
  ShieldCheck,
  Zap,
  Activity
} from 'lucide-react'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { FeatureBentoGrid } from '@/components/FeatureBentoGrid'

const FeatureIllustration = ({ type }: { type: string }) => {
  switch (type) {
    case "Intelligent Autocomplete":
      return (
        <div className="relative w-full aspect-square md:aspect-video flex items-center justify-center group">
          <div className="absolute inset-0 bg-gradient-to-br from-[#10b981]/10 to-transparent rounded-[40px] border border-white/5 overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_30%,rgba(16,185,129,0.05)_0%,transparent_70%)]" />
          </div>
          <div className="relative z-10 w-[85%] bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl transform group-hover:-translate-y-2 transition-transform duration-500">
            <div className="flex items-center gap-2 mb-6 border-b border-white/5 pb-4">
              <div className="w-3 h-3 rounded-full bg-red-500/20" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
              <div className="w-3 h-3 rounded-full bg-green-500/20" />
              <div className="ml-2 px-2 py-0.5 rounded bg-white/5 text-[10px] text-white/40 font-mono">auth_provider.ts</div>
            </div>
            <div className="space-y-4 font-mono text-sm">
              <div className="flex gap-4">
                <span className="text-white/20 select-none">12</span>
                <span className="text-blue-400">export <span className="text-purple-400">async function</span> <span className="text-yellow-400">validateSession</span>() &#123;</span>
              </div>
              <div className="flex gap-4">
                <span className="text-white/20 select-none">13</span>
                <span className="text-white/60 ml-4">const session = <span className="text-purple-400">await</span> auth.getSession();</span>
              </div>
              <div className="flex gap-4 relative">
                <span className="text-white/20 select-none">14</span>
                <div className="ml-4 flex items-center">
                  <span className="text-[#10b981] bg-[#10b981]/10 px-1 rounded animate-pulse">if (!session) return redirect("/login");</span>
                  <div className="w-[2px] h-5 bg-[#10b981] ml-1 animate-caret" />
                </div>
                <div className="absolute -right-4 -top-8 bg-[#10b981] text-[#0a0a0a] text-[10px] font-bold px-2 py-1 rounded-md shadow-lg rotate-12">
                  AI Suggestion
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    case "Automated Documentation":
      return (
        <div className="relative w-full aspect-square md:aspect-video flex items-center justify-center group">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent rounded-[40px] border border-white/5 overflow-hidden" />
          <div className="relative z-10 w-[80%] flex flex-col gap-4">
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 transform -rotate-2 group-hover:rotate-0 transition-transform duration-500">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                  <FileCode className="w-4 h-4 text-purple-400" />
                </div>
                <div className="h-3 w-24 bg-white/10 rounded-full" />
              </div>
              <div className="space-y-2">
                <div className="h-2 w-full bg-white/5 rounded-full" />
                <div className="h-2 w-[80%] bg-white/5 rounded-full" />
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 self-end w-[90%] transform rotate-2 group-hover:rotate-0 transition-transform duration-500 delay-75">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-[#10b981]/20 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-[#10b981]" />
                </div>
                <div className="h-3 w-32 bg-[#10b981]/20 rounded-full" />
              </div>
              <div className="space-y-2">
                <div className="h-2 w-full bg-white/5 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      )
    case "Security Shield":
      return (
        <div className="relative w-full aspect-square md:aspect-video flex items-center justify-center group">
          <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent rounded-[40px] border border-white/5 overflow-hidden" />
          <div className="relative z-10 flex items-center justify-center">
            <div className="w-32 h-32 rounded-full border-2 border-red-500/20 flex items-center justify-center relative">
              <div className="absolute inset-0 border-2 border-red-500/40 rounded-full animate-ping opacity-20" />
              <Lock className="w-12 h-12 text-red-500 group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute -top-4 -right-4 bg-red-500/20 backdrop-blur-md border border-red-500/40 px-3 py-1 rounded-full flex items-center gap-2">
                <span className="text-[10px] font-bold text-red-400">VULNERABILITY BLOCKED</span>
              </div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              {[0, 72, 144, 216, 288].map((deg) => (
                <div 
                  key={deg}
                  className="absolute w-[180px] h-[1px] bg-gradient-to-r from-transparent via-red-500/20 to-transparent"
                  style={{ transform: `rotate(${deg}deg)` }}
                />
              ))}
            </div>
          </div>
        </div>
      )
    case "Team Collaboration":
      return (
        <div className="relative w-full aspect-square md:aspect-video flex items-center justify-center group">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent rounded-[40px] border border-white/5 overflow-hidden" />
          <div className="relative z-10 w-full flex items-center justify-center px-8">
            <div className="flex -space-x-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-16 h-16 rounded-full bg-[#121212] border-4 border-[#0a0a0a] flex items-center justify-center group-hover:translate-x-2 transition-transform duration-500" style={{ transitionDelay: `${i * 50}ms` }}>
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-emerald-400" />
                  </div>
                </div>
              ))}
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-emerald-500/10 rounded-full animate-spin-slow" />
          </div>
        </div>
      )
    case "Performance Analytics":
      return (
        <div className="relative w-full aspect-square md:aspect-video flex items-center justify-center group">
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 to-transparent rounded-[40px] border border-white/5 overflow-hidden" />
          <div className="relative z-10 w-[80%] h-[60%] flex items-end gap-2">
            {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                whileInView={{ height: `${h}%` }}
                transition={{ delay: i * 0.1, duration: 1 }}
                className="flex-1 bg-gradient-to-t from-yellow-500/40 to-yellow-500/10 rounded-t-lg border-x border-t border-yellow-500/20"
              />
            ))}
            <div className="absolute top-0 right-0 bg-white/5 backdrop-blur-md border border-white/10 p-3 rounded-xl shadow-2xl">
              <div className="text-[10px] text-white/40 mb-1">Load Time</div>
              <div className="text-xl font-bold text-yellow-500">0.8s</div>
              <div className="text-[9px] text-[#10b981]">↓ 12% improvement</div>
            </div>
          </div>
        </div>
      )
    case "Customizable Engines":
      return (
        <div className="relative w-full aspect-square md:aspect-video flex items-center justify-center group">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent rounded-[40px] border border-white/5 overflow-hidden" />
          <div className="relative z-10 grid grid-cols-2 gap-4">
            {[Settings, Cpu, Zap, Activity].map((Icon, i) => (
              <div key={i} className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-blue-500/10 group-hover:border-blue-500/30 transition-all duration-500">
                <Icon className="w-6 h-6 text-blue-400" />
              </div>
            ))}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-1 h-full bg-gradient-to-b from-transparent via-blue-500/20 to-transparent" />
              <div className="h-1 w-full bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
            </div>
          </div>
        </div>
      )
    default:
      return null
  }
}

const DetailedFeatures = () => {
  const details = [
    {
      title: "Intelligent Autocomplete",
      description: "Our AI doesn't just suggest the next word; it predicts entire blocks of code based on your intent. It learns from your codebase to provide suggestions that actually make sense in your specific context.",
      icon: Rocket,
      benefits: ["Context-aware logic", "Framework-specific syntax", "Project-wide consistency"],
      gradient: "from-blue-500/10 to-cyan-500/10"
    },
    {
      title: "Automated Documentation",
      description: "Say goodbye to outdated READMEs. Autonity automatically generates and maintains documentation for your functions, components, and APIs in real-time.",
      icon: FileCode,
      benefits: ["TSDoc generation", "API endpoint docs", "Component storyboards"],
      gradient: "from-purple-500/10 to-pink-500/10"
    },
    {
      title: "Security Shield",
      description: "Every line of code generated or written is scanned against a database of known vulnerabilities. We ensure your secrets are never committed and your logic is robust.",
      icon: Lock,
      benefits: ["Secret detection", "XSS prevention", "SQL injection guard"],
      gradient: "from-red-500/10 to-orange-500/10"
    },
    {
      title: "Team Collaboration",
      description: "Share code snippets, architectural decisions, and AI prompts with your team effortlessly. Synchronize coding standards across the entire organization.",
      icon: MessageSquare,
      benefits: ["Shared prompt library", "Code review assistance", "Team style guides"],
      gradient: "from-[#10b981]/10 to-emerald-500/10"
    },
    {
      title: "Performance Analytics",
      description: "Visualize how your code changes impact bundle size, runtime performance, and user experience with deep-dive analytics integrated into your workflow.",
      icon: BarChart3,
      benefits: ["Bundle size tracking", "Runtime profiling", "Memory leak detection"],
      gradient: "from-yellow-500/10 to-amber-500/10"
    },
    {
      title: "Customizable Engines",
      description: "Fine-tune the AI to follow your company's internal design patterns and architectural preferences. Train it on your private repositories securely.",
      icon: Settings,
      benefits: ["Private LLM training", "Design system alignment", "Custom linting rules"],
      gradient: "from-slate-500/10 to-zinc-500/10"
    }
  ]

  return (
    <div className="mt-32 max-w-7xl mx-auto px-6">
      <div className="text-center mb-32">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          Deep Dive into <span className="text-[#10b981]">Capabilities</span>
        </h2>
        <p className="text-white/40 text-lg max-w-2xl mx-auto font-medium">
          Explore the advanced engineering that powers the world's most sophisticated AI developer tool.
        </p>
      </div>

      <div className="space-y-40">
        {details.map((detail, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 md:gap-24`}
          >
            <div className="flex-1 space-y-8">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-[#10b981]/10 border border-[#10b981]/20">
                <detail.icon className="w-5 h-5 text-[#10b981]" />
                <span className="text-[13px] font-bold text-[#10b981] uppercase tracking-wider">{detail.title}</span>
              </div>
              
              <h3 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                {detail.title === "Intelligent Autocomplete" ? "Write code at the speed of thought." : 
                 detail.title === "Automated Documentation" ? "Self-documenting codebases." :
                 detail.title === "Security Shield" ? "Security built into every commit." :
                 detail.title === "Team Collaboration" ? "Seamless team synchronization." :
                 detail.title === "Performance Analytics" ? "Optimization through data." :
                 "Your AI, your standards."}
              </h3>
              
              <p className="text-white/50 text-lg leading-relaxed max-w-xl">
                {detail.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {detail.benefits.map((benefit, j) => (
                  <div key={j} className="flex items-center gap-3 group/item">
                    <div className="w-6 h-6 rounded-full bg-[#10b981]/10 flex items-center justify-center group-hover/item:bg-[#10b981]/20 transition-colors">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#10b981]" />
                    </div>
                    <span className="text-sm text-white/70 font-medium group-hover/item:text-white transition-colors">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1 w-full">
              <FeatureIllustration type={detail.title} />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}


const WorkflowSection = () => {
  const steps = [
    {
      title: "Context Injection",
      desc: "Our engine scans your local and remote project context to understand your architecture.",
      icon: Cpu
    },
    {
      title: "Neural Synthesis",
      desc: "Advanced LLMs generate multiple implementation strategies based on best practices.",
      icon: RefreshCw
    },
    {
      title: "Validation & Tuning",
      desc: "The code is automatically linted, tested, and optimized for your target environment.",
      icon: ShieldCheck
    },
    {
      title: "Instant Deployment",
      desc: "Apply changes with a single click, or integrate into your CI/CD pipeline seamlessly.",
      icon: Zap
    }
  ]

  return (
    <div className="mt-40 max-w-7xl mx-auto px-6 py-24 bg-[#0a0a0a] rounded-[60px] border border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.05)_0%,transparent_70%)]" />
      
      <div className="text-center mb-20 relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">How <span className="text-[#10b981]">Autonity</span> Works</h2>
        <p className="text-white/40 text-lg max-w-xl mx-auto">A seamless workflow designed for modern engineering teams.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
        {steps.map((step, i) => (
          <div key={i} className="flex flex-col items-center text-center group">
            <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-8 group-hover:border-[#10b981]/50 group-hover:bg-[#10b981]/10 transition-all">
              <step.icon className="w-6 h-6 text-[#10b981]" />
            </div>
            <h4 className="text-white font-bold mb-4">{step.title}</h4>
            <p className="text-white/40 text-sm leading-relaxed">{step.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#10b981]/30 overflow-x-hidden">
      <Navbar />
      
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-[#10b981]/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#10b981]/5 rounded-full blur-[150px] -z-10" />

      <section className="pt-40 pb-20 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-[#10b981]/10 border border-[#10b981]/20 px-4 py-1.5 rounded-full mb-8"
            >
              <Sparkles className="w-4 h-4 text-[#10b981]" />
              <span className="text-[13px] font-medium text-[#10b981]">Unmatched Feature Suite</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-5xl md:text-7xl font-light tracking-tight mb-8 leading-[1.1]"
            >
              Powerful tools for <br />
              <span className="text-[#10b981]">Elite Developers</span>
            </motion.h1>
            <p className="text-white/40 text-lg max-w-2xl mx-auto font-medium">
              Everything you need to build, scale, and secure your applications with the speed of thought.
            </p>
          </div>

          <FeatureBentoGrid />
          <WorkflowSection />
          <DetailedFeatures />
        </div>
      </section>

      <Footer />
    </main>
  )
}
