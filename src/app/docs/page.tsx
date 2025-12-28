"use client"

import React from 'react'
import Link from 'next/link'
import { 
  Rocket, 
  Sparkles, 
  Coins, 
  Copy, 
  ChevronDown,
  Play
} from 'lucide-react'

export default function IntroductionPage() {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">Introduction</h1>
          <p className="text-white/60 text-lg max-w-2xl leading-relaxed">
            Orchids is an AI tool for building apps, games, tools, websites, UI, anything with AI. 
            Its the best way to build with AI and a next step forward in vibe coding.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg px-3 py-1.5 text-xs font-medium transition-all group">
            <Copy className="w-3.5 h-3.5 text-white/40 group-hover:text-white" />
            <span>Copy page</span>
            <ChevronDown className="w-3.5 h-3.5 text-white/20" />
          </button>
        </div>
      </div>

      {/* Video Placeholder */}
      <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-white/10 bg-white/5 group cursor-pointer">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-[#10b981] flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.3)] group-hover:scale-110 transition-transform duration-500">
            <Play className="w-6 h-6 text-black fill-black ml-1" />
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-6 left-6 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#10b981]/20 border border-[#10b981]/40 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-[#10b981]" />
          </div>
          <span className="text-sm font-medium">Watch the introduction video</span>
        </div>
      </div>

      {/* Navigation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link 
          href="/docs/quickstart"
          className="col-span-1 md:col-span-2 group relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#10b981]/50 transition-all overflow-hidden"
        >
          <div className="absolute inset-0 bg-[#10b981]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#10b981]/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Rocket className="w-6 h-6 text-[#10b981]" />
            </div>
            <div>
              <h3 className="font-bold text-lg">Start here</h3>
              <p className="text-white/40 text-sm">Follow our three step quickstart guide.</p>
            </div>
          </div>
        </Link>

        <Link 
          href="/features"
          className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#10b981]/50 transition-all overflow-hidden"
        >
          <div className="absolute inset-0 bg-[#10b981]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Sparkles className="w-5 h-5 text-white/60" />
            </div>
            <div>
              <h3 className="font-bold">Features</h3>
              <p className="text-white/40 text-xs">Explore all the powerful features Orchids has to offer.</p>
            </div>
          </div>
        </Link>

        <Link 
          href="/docs/pricing"
          className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#10b981]/50 transition-all overflow-hidden"
        >
          <div className="absolute inset-0 bg-[#10b981]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Coins className="w-5 h-5 text-white/60" />
            </div>
            <div>
              <h3 className="font-bold">Pricing, Plans, and Tokens</h3>
              <p className="text-white/40 text-xs">Learn about our pricing, plans, and token usage policies.</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  )
}
