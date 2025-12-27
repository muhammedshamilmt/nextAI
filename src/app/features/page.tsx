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

const FeatureIllustration = ({ type }: { type: string }) => {
  switch (type) {
    case "autocomplete":
      return (
        <div className="relative w-full aspect-square max-w-[400px] mx-auto flex items-center justify-center">
          <div className="absolute inset-0 bg-[#10b981]/5 rounded-full blur-3xl" />
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="relative z-10 w-full h-[240px] bg-[#1a1a1a] border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="h-8 bg-white/5 border-b border-white/10 flex items-center px-4 gap-2">
              <div className="w-2 h-2 rounded-full bg-red-500/50" />
              <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
              <div className="w-2 h-2 rounded-full bg-green-500/50" />
            </div>
            <div className="p-6 font-mono text-sm space-y-3">
              <div className="flex gap-4">
                <span className="text-white/20">1</span>
                <span className="text-purple-400">function</span>
                <span className="text-blue-400">fetchData</span>
                <span className="text-white">() {"{"}</span>
              </div>
              <div className="flex gap-4">
                <span className="text-white/20">2</span>
                <span className="pl-4 text-white/40">const response = </span>
                <motion.span 
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-[#10b981] border-b-2 border-[#10b981]"
                >
                  await api.get('/users');
                </motion.span>
              </div>
              <div className="flex gap-4">
                <span className="text-white/20">3</span>
                <span className="pl-4 text-purple-400">return</span>
                <span className="text-white"> response.data;</span>
              </div>
              <div className="flex gap-4 text-white/20">
                <span >4</span>
                <span>{"}"}</span>
              </div>
            </div>
            <div className="absolute bottom-4 right-4 bg-[#10b981] text-black text-[10px] font-bold px-2 py-1 rounded flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              AI SUGGESTION
            </div>
          </motion.div>
        </div>
      )
    case "docs":
      return (
        <div className="relative w-full aspect-square max-w-[400px] mx-auto flex items-center justify-center">
          <div className="absolute inset-0 bg-purple-500/5 rounded-full blur-3xl" />
          <div className="grid grid-cols-2 gap-4 w-full h-[280px]">
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              className="bg-[#1a1a1a] border border-white/10 rounded-xl p-4 flex flex-col gap-3"
            >
              <div className="w-full h-2 bg-white/10 rounded" />
              <div className="w-2/3 h-2 bg-white/10 rounded" />
              <div className="mt-auto space-y-2">
                <div className="w-full h-1 bg-purple-500/30 rounded" />
                <div className="w-full h-1 bg-purple-500/30 rounded" />
              </div>
            </motion.div>
            <motion.div 
              initial={{ x: 20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-4 relative overflow-hidden"
            >
              <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center mb-4">
                <FileCode className="w-4 h-4 text-purple-400" />
              </div>
              <div className="space-y-2">
                <div className="w-full h-2 bg-purple-400/40 rounded" />
                <div className="w-full h-2 bg-purple-400/40 rounded" />
                <div className="w-3/4 h-2 bg-purple-400/40 rounded" />
              </div>
              <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-purple-500/20 rounded-full blur-2xl" />
            </motion.div>
          </div>
        </div>
      )
    case "security":
      return (
        <div className="relative w-full aspect-square max-w-[400px] mx-auto flex items-center justify-center">
          <div className="absolute inset-0 bg-red-500/5 rounded-full blur-3xl" />
          <div className="relative">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-64 h-64 rounded-full border border-dashed border-red-500/20 flex items-center justify-center"
            >
              <div className="w-48 h-48 rounded-full border border-dashed border-red-500/40" />
            </motion.div>
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div 
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-24 h-24 rounded-3xl bg-red-500/10 border border-red-500/30 flex items-center justify-center shadow-[0_0_50px_rgba(239,68,68,0.2)]"
              >
                <Lock className="w-10 h-10 text-red-500" />
              </motion.div>
            </div>
            {["XSS", "SQLi", "RCE"].map((vuln, i) => (
              <motion.div
                key={vuln}
                animate={{ 
                  y: [0, -10, 0],
                  opacity: [0, 1, 0]
                }}
                transition={{ duration: 3, delay: i * 1, repeat: Infinity }}
                className="absolute text-[10px] font-bold text-red-400/60 bg-red-500/5 border border-red-500/20 px-2 py-1 rounded"
                style={{
                  top: i === 0 ? '10%' : i === 1 ? '40%' : '70%',
                  left: i === 0 ? '80%' : i === 1 ? '90%' : '80%'
                }}
              >
                {vuln} DETECTED
              </motion.div>
            ))}
          </div>
        </div>
      )
    case "collaboration":
      return (
        <div className="relative w-full aspect-square max-w-[400px] mx-auto flex items-center justify-center">
          <div className="absolute inset-0 bg-[#10b981]/5 rounded-full blur-3xl" />
          <div className="flex gap-[-20px] items-center">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.2 }}
                className="w-20 h-20 rounded-full border-4 border-[#0a0a0a] bg-[#1a1a1a] flex items-center justify-center overflow-hidden"
                style={{ marginLeft: i > 1 ? '-20px' : '0' }}
              >
                <div className={`w-full h-full bg-gradient-to-br ${i === 1 ? 'from-blue-500 to-cyan-500' : i === 2 ? 'from-[#10b981] to-emerald-500' : 'from-purple-500 to-pink-500'} opacity-50`} />
              </motion.div>
            ))}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#10b981] text-black p-3 rounded-2xl shadow-xl"
            >
              <MessageSquare className="w-6 h-6" />
            </motion.div>
          </div>
        </div>
      )
    default:
      return (
        <div className="relative w-full aspect-square max-w-[400px] mx-auto flex items-center justify-center">
          <div className="absolute inset-0 bg-[#10b981]/5 rounded-full blur-3xl" />
          <div className="w-48 h-48 border border-white/10 rounded-3xl bg-[#121212] flex items-center justify-center">
            <Sparkles className="w-12 h-12 text-[#10b981]/40" />
          </div>
        </div>
      )
  }
}

const DetailedFeatures = () => {
  const details = [
    {
      id: "autocomplete",
      title: "Intelligent Autocomplete",
      description: "Our engine doesn't just guess the next word; it architecturally understands your entire project. By indexing your local codebase and external dependencies, it provides suggestions that follow your established patterns and naming conventions.",
      longDescription: "Imagine an assistant that knows your context as well as you do. Autonity analyzes your types, interfaces, and function signatures in real-time to provide high-fidelity code completions. Whether you're building a complex React component or a robust backend API, our autocomplete reduces boilerplate and eliminates syntax errors before they happen.",
      icon: Rocket,
      benefits: ["Deep project indexing", "Type-safe completions", "Framework-specific optimization", "Real-time context updates"],
      gradient: "from-blue-500/10 to-cyan-500/10"
    },
    {
      id: "docs",
      title: "Automated Documentation",
      description: "Code is read more often than it's written. We ensure your team always has access to clear, up-to-date documentation without the manual overhead of writing READMEs or TSDoc comments.",
      longDescription: "Autonity automatically generates comprehensive documentation as you code. It extracts metadata from your types and logic to build interactive API references, component storyboards, and architectural overviews. When you change a function signature, your documentation updates instantly across the entire project.",
      icon: FileCode,
      benefits: ["Zero-config TSDoc", "Interactive API playgrounds", "Auto-updating READMEs", "Storybook-style component previews"],
      gradient: "from-purple-500/10 to-pink-500/10"
    },
    {
      id: "security",
      title: "Security Shield",
      description: "Security shouldn't be an afterthought. Our platform integrates advanced static analysis and threat detection directly into your development workflow to catch vulnerabilities at the source.",
      longDescription: "Every snippet generated by Autonity is pre-screened against a global database of security vulnerabilities. We detect potential SQL injections, XSS attacks, and insecure dependencies in real-time. Additionally, our 'Secret Guard' prevents accidental commits of API keys and environment variables by masking them before they reach your version control.",
      icon: Lock,
      benefits: ["Real-time vulnerability scanning", "Secret & PII detection", "Insecure pattern blocking", "Automated security patches"],
      gradient: "from-red-500/10 to-orange-500/10"
    },
    {
      id: "collaboration",
      title: "Team Collaboration",
      description: "Scale your engineering culture effortlessly. Autonity acts as a shared knowledge base that helps teams stay synchronized on coding standards and architectural decisions.",
      longDescription: "Create organization-wide prompt libraries and shareable code snippets that enforce your team's best practices. Our collaboration tools allow senior developers to 'train' the AI on specific project architectures, ensuring that new contributors produce code that feels like it was written by a core team member from day one.",
      icon: MessageSquare,
      benefits: ["Shared prompt repository", "Team-wide style enforcement", "Peer review automation", "Knowledge base synchronization"],
      gradient: "from-[#10b981]/10 to-emerald-500/10"
    }
  ]

  return (
    <div className="mt-40 max-w-7xl mx-auto px-6">
      <div className="text-center mb-32">
        <h2 className="text-4xl md:text-7xl font-bold tracking-tight mb-8">
          The <span className="text-[#10b981]">Complete</span> Suite
        </h2>
        <p className="text-white/40 text-lg max-w-3xl mx-auto font-medium leading-relaxed">
          We've engineered every feature to work in perfect harmony, creating a development environment that's faster, safer, and more collaborative.
        </p>
      </div>

      <div className="space-y-40">
        {details.map((detail, i) => (
          <div key={detail.id} className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-16 md:gap-24`}>
            <div className="flex-1 space-y-8">
              <motion.div 
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="inline-flex items-center gap-3 text-[#10b981] font-bold tracking-widest text-xs uppercase"
              >
                <detail.icon className="w-5 h-5" />
                {detail.title}
              </motion.div>
              
              <motion.h3 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-bold leading-tight"
              >
                {detail.description}
              </motion.h3>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-white/40 text-lg leading-relaxed"
              >
                {detail.longDescription}
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4"
              >
                {detail.benefits.map((benefit, j) => (
                  <div key={j} className="flex items-center gap-3 group">
                    <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-[#10b981]/50 transition-colors">
                      <CheckCircle2 className="w-4 h-4 text-[#10b981]" />
                    </div>
                    <span className="text-sm text-white/60 font-medium">{benefit}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            <div className="flex-1 w-full relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, x: i % 2 === 0 ? 20 : -20 }}
                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                className="relative z-10"
              >
                <FeatureIllustration type={detail.id} />
              </motion.div>
              
              {/* Decorative backgrounds */}
              <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-br ${detail.gradient} blur-[120px] rounded-full -z-10 opacity-30`} />
            </div>
          </div>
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
