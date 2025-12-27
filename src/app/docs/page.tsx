"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Zap, 
  Search, 
  Rocket, 
  BookOpen, 
  Coins, 
  Copy, 
  ChevronRight, 
  PlayCircle,
  Sparkles,
  Layers,
  Sun,
  Moon,
  ArrowRight,
  CheckCircle2,
  X,
  MessageSquare,
  Github,
  Twitter,
  Linkedin,
  Monitor,
  Cpu,
  ShieldCheck,
  Globe
} from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const DiscordIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.086 2.157 2.419c0 1.334-.947 2.419-2.157 2.419zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.086 2.157 2.419c0 1.334-.946 2.419-2.157 2.419z"/>
  </svg>
)

const XIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932L18.901 1.153ZM17.61 20.644h2.039L6.486 3.24H4.298L17.61 20.644Z"/>
  </svg>
)

const SidebarItem = ({ 
  icon: Icon, 
  label, 
  active, 
  onClick 
}: { 
  icon: any, 
  label: string, 
  active: boolean, 
  onClick: () => void 
}) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 group ${
      active 
        ? 'bg-[#10b981]/10 text-[#10b981] border border-[#10b981]/20' 
        : 'text-white/40 hover:text-white hover:bg-white/5 border border-transparent'
    }`}
  >
    <Icon className={`w-4 h-4 ${active ? 'text-[#10b981]' : 'group-hover:text-white'}`} />
    <span className="text-[13px] font-medium">{label}</span>
  </button>
)

const Introduction = () => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="space-y-12"
  >
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-bold tracking-tight">Introduction</h1>
        <Button variant="outline" size="sm" className="bg-[#121212] border-white/10 hover:bg-white/5 text-[12px] h-8 gap-2">
          <Copy className="w-3.5 h-3.5" />
          Copy page
        </Button>
      </div>
      <p className="text-white/40 text-lg leading-relaxed max-w-3xl">
        NextAi is an AI tool for building apps, games, tools, websites, UI, anything with AI. It's the best way to build with AI and a next step forward in vibe coding.
      </p>
    </div>

    {/* Video Placeholder */}
    <div className="aspect-video w-full bg-[#121212] border border-white/10 rounded-2xl relative overflow-hidden group">
      <div className="absolute inset-0 flex items-center justify-center">
        <PlayCircle className="w-16 h-16 text-[#10b981] opacity-40 group-hover:opacity-100 transition-opacity" />
      </div>
      <div className="absolute bottom-6 left-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-[#10b981] rounded-full flex items-center justify-center">
          <Zap className="w-5 h-5 text-black fill-black" />
        </div>
        <span className="text-xl font-bold">NextAi</span>
      </div>
      {/* Fake progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/5">
        <div className="h-full w-1/3 bg-[#10b981]" />
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Link href="#" className="p-6 bg-[#121212] border border-white/10 rounded-2xl hover:border-[#10b981]/30 transition-all group">
        <Rocket className="w-6 h-6 text-[#10b981] mb-4" />
        <h3 className="font-bold text-lg mb-2">Start here</h3>
        <p className="text-white/40 text-sm">Follow our three step quickstart guide to launch your first project.</p>
      </Link>
      <Link href="#" className="p-6 bg-[#121212] border border-white/10 rounded-2xl hover:border-[#10b981]/30 transition-all group">
        <Sparkles className="w-6 h-6 text-[#10b981] mb-4" />
        <h3 className="font-bold text-lg mb-2">Features</h3>
        <p className="text-white/40 text-sm">Explore all the powerful features NextAi has to offer for modern development.</p>
      </Link>
      <Link href="#" className="p-6 bg-[#121212] border border-white/10 rounded-2xl hover:border-[#10b981]/30 transition-all group md:col-span-2">
        <Coins className="w-6 h-6 text-[#10b981] mb-4" />
        <h3 className="font-bold text-lg mb-2">Pricing, Plans, and Tokens</h3>
        <p className="text-white/40 text-sm">Learn about our pricing pricing, plans, and token usage policies.</p>
      </Link>
    </div>
  </motion.div>
)

const Quickstart = () => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="space-y-12"
  >
    <div className="space-y-4">
      <h1 className="text-4xl font-bold tracking-tight">Quickstart</h1>
      <p className="text-white/40 text-lg leading-relaxed max-w-3xl">
        Get up and running with NextAi in less than 5 minutes. This guide will walk you through the core workflow of building with AI.
      </p>
    </div>

    <div className="space-y-16">
      {[
        {
          step: "01",
          title: "Sign up and Create Project",
          description: "Create an account on NextAi and start a new project. You can choose from templates or start with a blank canvas.",
          icon: Rocket
        },
        {
          step: "02",
          title: "Describe your Vision",
          description: "Use the prompt bar to describe what you want to build. Be specific or keep it high-level—NextAi understands context and intent.",
          icon: MessageSquare
        },
        {
          step: "03",
          title: "Iterate and Deploy",
          description: "Review the generated code, make changes with natural language, and deploy to our edge network with a single click.",
          icon: Globe
        }
      ].map((item, i) => (
        <div key={i} className="flex gap-8 group">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-[#10b981]/10 border border-[#10b981]/20 rounded-full flex items-center justify-center font-bold text-[#10b981] text-sm shrink-0">
              {item.step}
            </div>
            {i < 2 && <div className="w-px h-full bg-white/5 my-4 group-hover:bg-[#10b981]/20 transition-colors" />}
          </div>
          <div className="space-y-4 pb-8">
            <div className="flex items-center gap-3">
              <item.icon className="w-5 h-5 text-white/60" />
              <h3 className="text-xl font-bold text-white">{item.title}</h3>
            </div>
            <p className="text-white/40 leading-relaxed max-w-2xl">{item.description}</p>
            <div className="p-6 bg-[#121212] border border-white/10 rounded-2xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-red-500/50" />
                <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                <div className="w-2 h-2 rounded-full bg-green-500/50" />
              </div>
              <code className="text-sm text-[#10b981] font-mono">
                {i === 0 && "npm create next-ai-app@latest"}
                {i === 1 && "nextai create \"A SaaS dashboard with dark mode and real-time charts\""}
                {i === 2 && "nextai deploy"}
              </code>
            </div>
          </div>
        </div>
      ))}
    </div>

    <div className="p-8 bg-[#10b981]/5 border border-[#10b981]/10 rounded-3xl flex items-center justify-between">
      <div>
        <h3 className="text-xl font-bold mb-2">Ready to build?</h3>
        <p className="text-white/40 text-sm">Jump into the dashboard and start your first project today.</p>
      </div>
      <Button className="bg-[#10b981] hover:bg-[#10b981]/90 text-black font-bold px-8 rounded-xl h-12">
        Open Dashboard
      </Button>
    </div>
  </motion.div>
)

const PricingAndTokens = () => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="space-y-12"
  >
    <div className="space-y-4">
      <h1 className="text-4xl font-bold tracking-tight">Pricing, Plans, and Tokens</h1>
      <p className="text-white/40 text-lg leading-relaxed max-w-3xl">
        Learn about our pricing plans and how token usage works. Choose the plan that fits your development scale.
      </p>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {[
        { name: "Free", price: "$0/month", tokens: "500k tokens/month", feature: "1 deployed site" },
        { name: "Pro", price: "$25/month", tokens: "2M tokens/month", feature: "10 deployed sites", popular: true },
        { name: "Premium", price: "$50/month", tokens: "4M tokens/month", feature: "25 deployed sites", extra: "Priority support" },
        { name: "Ultra", price: "$99/month", tokens: "12M tokens/month", feature: "Unlimited deployed sites", extra: "Priority access" },
      ].map((plan, i) => (
        <div key={i} className={`p-8 bg-[#121212] border ${plan.popular ? 'border-[#10b981]/30' : 'border-white/10'} rounded-3xl relative overflow-hidden group transition-all hover:border-[#10b981]/30`}>
          {plan.popular && (
            <div className="absolute top-0 right-0 bg-[#10b981] text-black text-[10px] font-bold px-4 py-1 rounded-bl-xl uppercase tracking-widest">
              Popular
            </div>
          )}
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
              <p className="text-2xl font-bold text-white">{plan.price}</p>
            </div>
            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center">
              <Coins className="w-6 h-6 text-[#10b981]" />
            </div>
          </div>
          <ul className="space-y-4 mb-8">
            <li className="flex items-center gap-3 text-sm text-white/80">
              <CheckCircle2 className="w-4 h-4 text-[#10b981]" />
              {plan.tokens}
            </li>
            <li className="flex items-center gap-3 text-sm text-white/80">
              <CheckCircle2 className="w-4 h-4 text-[#10b981]" />
              {plan.feature}
            </li>
            {plan.extra && (
              <li className="flex items-center gap-3 text-sm text-white/80">
                <CheckCircle2 className="w-4 h-4 text-[#10b981]" />
                {plan.extra}
              </li>
            )}
          </ul>
          <Button className={`w-full h-12 rounded-xl font-bold ${plan.popular ? 'bg-[#10b981] hover:bg-[#10b981]/90 text-black' : 'bg-white/5 hover:bg-white/10 text-white'}`}>
            Upgrade to {plan.name}
          </Button>
        </div>
      ))}
    </div>

    <div className="space-y-8">
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">What are Tokens?</h2>
        <p className="text-white/40 leading-relaxed">
          Tokens are the unit of measurement for AI output/work. Each token represents roughly a single english word. When you interact with NextAi, tokens are consumed based on the complexity and length of your request.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 bg-[#121212] border border-white/10 rounded-2xl space-y-4">
          <h3 className="font-bold text-[#10b981] text-sm uppercase tracking-widest">Example Token Usage</h3>
          <div className="space-y-3">
            {[
              { label: "Edit this button", usage: "~100-500 tokens" },
              { label: "Edit this page", usage: "~1,000 tokens" },
              { label: "Make me a mini mario game", usage: "~20k tokens" },
              { label: "Clone of Airbnb with Auth", usage: "~30k tokens" }
            ].map((ex, i) => (
              <div key={i} className="flex justify-between items-center text-sm border-b border-white/5 pb-2">
                <span className="text-white/60">"{ex.label}"</span>
                <span className="font-mono text-[#10b981]">{ex.usage}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 bg-[#121212] border border-white/10 rounded-2xl space-y-4">
          <h3 className="font-bold text-[#10b981] text-sm uppercase tracking-widest">Consumption Factors</h3>
          <div className="space-y-3">
            {[
              "Input text length (prompts and code)",
              "Output complexity (generated logic)",
              "Context size (files being analyzed)",
              "AI Models (some use more tokens)"
            ].map((factor, i) => (
              <div key={i} className="flex items-center gap-3 text-sm text-white/60">
                <div className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                {factor}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

    <div className="p-8 bg-[#121212] border border-white/10 rounded-3xl space-y-4">
      <h3 className="text-xl font-bold flex items-center gap-2">
        <ShieldCheck className="w-5 h-5 text-[#10b981]" />
        Billing
      </h3>
      <p className="text-white/40 text-sm">
        Token consumption resets monthly based on your billing cycle. Unused tokens do not roll over to the next month.
      </p>
    </div>

    <div className="p-8 bg-gradient-to-br from-[#10b981]/10 to-transparent border border-[#10b981]/10 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6">
      <div className="text-center md:text-left">
        <h3 className="text-xl font-bold mb-2">Need Help?</h3>
        <p className="text-white/40 text-sm">Contact our support team if you have questions about plans or billing.</p>
      </div>
      <div className="flex gap-4">
        <Button variant="outline" className="border-white/10 hover:bg-white/5 h-12 px-6 rounded-xl font-bold">
          Email Support
        </Button>
        <Button className="bg-white text-black hover:bg-white/90 h-12 px-6 rounded-xl font-bold">
          Chat with us
        </Button>
      </div>
    </div>
  </motion.div>
)

export default function DocsPage() {
  const [activeTab, setActiveTab] = useState<'intro' | 'quickstart' | 'pricing'>('intro')
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#10b981]/30 flex flex-col">
      {/* Top Navigation */}
      <nav className="h-16 border-b border-white/5 bg-[#0a0a0a]/80 backdrop-blur-xl sticky top-0 z-50 px-6 flex items-center justify-between">
        <div className="flex items-center gap-10">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 flex items-center justify-center relative">
              <div className="absolute inset-0 bg-[#10b981]/20 blur-md rounded-full group-hover:bg-[#10b981]/40 transition-all" />
              <Zap className="w-5 h-5 text-[#10b981] fill-[#10b981] relative z-10" />
            </div>
            <span className="text-lg font-bold tracking-tight">NextAi</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link href="/docs" className="text-sm font-bold text-[#10b981]">Docs</Link>
            <Link href="/features" className="text-sm font-medium text-white/40 hover:text-white transition-colors">Features</Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input 
              type="text" 
              placeholder="Search documentation..." 
              className="bg-[#121212] border border-white/10 rounded-full pl-10 pr-4 py-2 text-[13px] w-64 focus:outline-none focus:border-[#10b981]/50 transition-all"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
              <kbd className="text-[10px] bg-white/5 border border-white/10 rounded px-1.5 py-0.5 text-white/40">Ctrl</kbd>
              <kbd className="text-[10px] bg-white/5 border border-white/10 rounded px-1.5 py-0.5 text-white/40">K</kbd>
            </div>
          </div>
          <div className="h-4 w-px bg-white/10" />
          <Link href="#" className="text-sm font-medium text-white/40 hover:text-white">Support</Link>
          <Button className="bg-white text-black hover:bg-white/90 text-[13px] font-bold h-9 px-5 rounded-full flex items-center gap-2">
            Start a Project
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </nav>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-72 border-r border-white/5 hidden lg:block p-6 sticky top-16 h-[calc(100vh-64px)] overflow-y-auto">
          <div className="space-y-8">
            <div className="space-y-1">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-bold text-white/20 uppercase tracking-[0.2em]">Navigation</span>
                <div className="flex gap-2">
                  <button className="p-1 hover:bg-white/5 rounded"><Sun className="w-3 h-3 text-white/20" /></button>
                  <button className="p-1 hover:bg-white/5 rounded"><Moon className="w-3 h-3 text-[#10b981]" /></button>
                </div>
              </div>
              <SidebarItem 
                icon={BookOpen} 
                label="Introduction" 
                active={activeTab === 'intro'} 
                onClick={() => setActiveTab('intro')} 
              />
              <SidebarItem 
                icon={Rocket} 
                label="Quickstart" 
                active={activeTab === 'quickstart'} 
                onClick={() => setActiveTab('quickstart')} 
              />
              <SidebarItem 
                icon={Coins} 
                label="Pricing & Tokens" 
                active={activeTab === 'pricing'} 
                onClick={() => setActiveTab('pricing')} 
              />
            </div>

            <div className="space-y-4 pt-8 border-t border-white/5">
              <span className="text-[11px] font-bold text-white/20 uppercase tracking-[0.2em]">Community</span>
              <div className="space-y-2">
                {[
                  { icon: DiscordIcon, label: "Discord" },
                  { icon: XIcon, label: "X (Twitter)" },
                  { icon: Github, label: "GitHub" },
                  { icon: Linkedin, label: "LinkedIn" }
                ].map((social) => (
                  <Link key={social.label} href="#" className="flex items-center gap-3 px-4 py-2 text-white/40 hover:text-[#10b981] transition-all group">
                    <social.icon className="w-4 h-4" />
                    <span className="text-[13px] font-medium">{social.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="absolute bottom-6 left-6 right-6 p-4 bg-[#121212] border border-white/10 rounded-2xl">
             <div className="flex items-center gap-3 mb-2">
                <div className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
                <span className="text-[11px] font-bold text-white/60">System Status</span>
             </div>
             <p className="text-[10px] text-white/40">All systems operational across 24 regions.</p>
          </div>
        </aside>

        {/* Content area */}
        <section className="flex-1 p-6 md:p-12 lg:p-20 overflow-y-auto h-[calc(100vh-64px)]">
          <div className="max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              {activeTab === 'intro' && <Introduction key="intro" />}
              {activeTab === 'quickstart' && <Quickstart key="quickstart" />}
              {activeTab === 'pricing' && <PricingAndTokens key="pricing" />}
            </AnimatePresence>

            <div className="mt-40 pt-12 border-t border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center">
                    <Zap className="w-5 h-5 text-[#10b981]" />
                 </div>
                 <div>
                   <p className="text-sm font-bold text-white">NextAi Documentation</p>
                   <p className="text-[12px] text-white/40">Powered by Mintlify</p>
                 </div>
              </div>
              <div className="flex gap-6">
                <Link href="#" className="text-white/40 hover:text-white transition-colors"><XIcon className="w-5 h-5" /></Link>
                <Link href="#" className="text-white/40 hover:text-white transition-colors"><Github className="w-5 h-5" /></Link>
                <Link href="#" className="text-white/40 hover:text-white transition-colors"><DiscordIcon className="w-5 h-5" /></Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
