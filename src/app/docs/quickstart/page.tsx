"use client"

import React from 'react'
import { 
  Copy, 
  ChevronDown,
  ExternalLink,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import Link from 'next/link'

const steps = [
  {
    number: 1,
    title: 'Start from scratch or import',
    description: 'You can either start a new project by simply putting in a prompt or import any existing project from your local computer, GitHub, Lovable, v0, Replit, or Bolt.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=2070'
  },
  {
    number: 2,
    title: 'Chat to make changes to your project',
    description: 'Simply chat with the agent (features/orchids-agent) to make changes, add features, and fix bugs in your project.',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=2070'
  },
  {
    number: 3,
    title: 'Deploy',
    description: 'Deploy your project by clicking the "Deploy" button in the top right corner.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2015'
  }
]

export default function QuickstartPage() {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">Quickstart</h1>
          <p className="text-white/60 text-lg max-w-2xl leading-relaxed">
            Get started with Orchids in just a few seconds.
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

      {/* Steps */}
      <div className="space-y-16">
        {steps.map((step) => (
          <div key={step.number} className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-xl font-bold flex items-center gap-3">
                <span className="text-white/40">Step {step.number}:</span>
                {step.title}
              </h2>
              <p className="text-white/60 leading-relaxed">
                {step.description}
              </p>
            </div>
            <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 bg-white/5 group">
              <img 
                src={step.image} 
                alt={step.title}
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
          </div>
        ))}
      </div>

      {/* Next Steps Footer */}
      <div className="pt-12 border-t border-white/5">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-6">
          <div className="space-y-2 text-center max-w-lg mx-auto">
            <h3 className="text-2xl font-bold">Next steps</h3>
            <p className="text-white/40">
              That's it! You just created a fully-functional project in Orchids and shared it with the world. Try exploring these additional features in Orchids:
            </p>
          </div>

          <div className="flex items-center justify-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 text-blue-400 text-sm">
            <div className="w-5 h-5 rounded-full border-2 border-current flex items-center justify-center text-[10px] font-bold italic">i</div>
            <span>Need help? Join our active <Link href="#" className="underline hover:text-blue-300">Discord community</Link> and meet the founders!</span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Link 
              href="/docs"
              className="flex items-center justify-between p-4 rounded-xl border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all group"
            >
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase tracking-wider text-white/40 mb-1">Previous</span>
                <span className="font-bold group-hover:text-[#10b981] transition-colors">Introduction</span>
              </div>
              <ChevronLeft className="w-5 h-5 text-white/20 group-hover:text-white" />
            </Link>
            <Link 
              href="/docs/pricing"
              className="flex items-center justify-between p-4 rounded-xl border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all group text-right"
            >
              <ChevronRight className="w-5 h-5 text-white/20 group-hover:text-white" />
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase tracking-wider text-white/40 mb-1">Next</span>
                <span className="font-bold group-hover:text-[#10b981] transition-colors">Pricing, Plans, and Tokens</span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
