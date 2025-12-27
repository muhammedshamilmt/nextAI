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
  Zap
} from 'lucide-react'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { FeatureBentoGrid } from '@/components/FeatureBentoGrid'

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
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          Deep Dive into <span className="text-[#10b981]">Capabilities</span>
        </h2>
        <p className="text-white/40 text-lg max-w-2xl mx-auto font-medium">
          Explore the advanced engineering that powers the world's most sophisticated AI developer tool.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {details.map((detail, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`bg-[#121212] border border-[#262626] rounded-3xl p-8 hover:border-[#10b981]/30 transition-all duration-300 group relative overflow-hidden`}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${detail.gradient} opacity-0 group-hover:opacity-100 transition-opacity`} />
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-[#10b981]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <detail.icon className="w-6 h-6 text-[#10b981]" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{detail.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed mb-6">
                {detail.description}
              </p>
              <div className="space-y-3">
                {detail.benefits.map((benefit, j) => (
                  <div key={j} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#10b981]/60" />
                    <span className="text-[12px] text-white/60 font-medium">{benefit}</span>
                  </div>
                ))}
              </div>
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
