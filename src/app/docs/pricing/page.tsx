"use client"

import React from 'react'
import { 
  Copy, 
  ChevronDown,
  Check,
  Zap,
  ChevronLeft
} from 'lucide-react'
import Link from 'next/link'

const plans = [
  {
    name: 'Pro',
    price: '20',
    description: 'For individuals and small teams.',
    features: [
      'Everything in Free',
      'Unlimited projects',
      '25 deployed sites',
      'Priority support'
    ]
  },
  {
    name: 'Premium',
    price: '40',
    description: 'For power users and growing teams.',
    features: [
      'Everything in Pro, plus:',
      'Unlimited deployed sites',
      'Priority access to new features'
    ],
    popular: true
  }
]

const tokenUsage = [
  { action: '"Edit this button"', tokens: '100-500 tokens' },
  { action: '"Edit this page"', tokens: '1,000 tokens' },
  { action: '"Make me a mini mario game"', tokens: '20k tokens' },
  { action: '"Make me a clone of airbnb with database and auth set up"', tokens: '10k tokens' }
]

export default function PricingPage() {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">Pricing, Plans, and Tokens</h1>
          <p className="text-white/60 text-lg max-w-2xl leading-relaxed">
            Learn about our pricing plans and how token usage works.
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

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {plans.map((plan) => (
          <div 
            key={plan.name}
            className={`
              relative p-8 rounded-3xl border transition-all duration-500
              ${plan.popular ? 'bg-white/5 border-[#10b981]/30 shadow-[0_0_40px_rgba(16,185,129,0.05)]' : 'bg-white/[0.02] border-white/10'}
            `}
          >
            {plan.popular && (
              <div className="absolute top-4 right-4 bg-[#10b981]/10 text-[#10b981] text-[10px] font-bold px-2 py-0.5 rounded-full border border-[#10b981]/20">
                Popular
              </div>
            )}
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold">${plan.price}</span>
                  <span className="text-white/40 text-sm">/month</span>
                </div>
                <p className="text-white/40 text-sm leading-relaxed">
                  {plan.description}
                </p>
              </div>

              <div className="space-y-3">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3 text-sm text-white/70">
                    <div className="w-4 h-4 rounded-full bg-[#10b981]/10 flex items-center justify-center">
                      <Check className="w-2.5 h-2.5 text-[#10b981]" />
                    </div>
                    {feature}
                  </div>
                ))}
              </div>

              <button className={`
                w-full py-3 rounded-xl font-bold text-sm transition-all duration-300
                ${plan.popular ? 'bg-[#10b981] text-black hover:bg-[#34d399]' : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'}
              `}>
                Upgrade to {plan.name}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* What are Tokens? */}
      <div className="space-y-8 pt-12 border-t border-white/5">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold">What are Tokens?</h2>
          <p className="text-white/60 leading-relaxed max-w-3xl">
            Tokens are the unit of measurement for AI output/work. Each token represents roughly a single English word. When you interact with Orchids, tokens are consumed based on the complexity and length of your request.
          </p>
        </div>

        <div className="bg-white/[0.02] border border-white/10 rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-white/10 bg-white/5">
            <h3 className="font-bold text-sm">Example token usage:</h3>
          </div>
          <div className="divide-y divide-white/5">
            {tokenUsage.map((usage) => (
              <div key={usage.action} className="px-6 py-4 flex items-center justify-between group hover:bg-white/[0.01] transition-colors">
                <code className="text-sm text-[#10b981] bg-[#10b981]/5 px-2 py-0.5 rounded border border-[#10b981]/10">
                  {usage.action}
                </div>
                <span className="text-sm font-medium text-white/60 group-hover:text-white transition-colors">
                  ~{usage.tokens}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-bold">Token consumption factors:</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              'Number of files in the project',
              'Complexity of the requested change',
              'Length of the AI response',
              'Use of specialized models (e.g. GPT-4o, Claude 3.5 Sonnet)'
            ].map((factor) => (
              <li key={factor} className="flex items-center gap-3 text-sm text-white/40 bg-white/5 p-4 rounded-xl border border-white/10">
                <div className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                {factor}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-6 flex flex-col items-center text-center gap-3">
          <Zap className="w-6 h-6 text-blue-400" />
          <p className="text-blue-400 text-sm font-medium">
            Token consumption resets monthly according to your billing cycle.
          </p>
        </div>
      </div>

      {/* Footer Nav */}
      <div className="pt-12 border-t border-white/5">
        <Link 
          href="/docs/quickstart"
          className="inline-flex items-center gap-2 text-white/40 hover:text-[#10b981] transition-colors group"
        >
          <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <div className="flex flex-col items-start">
            <span className="text-[10px] font-bold uppercase tracking-wider mb-1">Previous</span>
            <span className="font-bold">Quickstart</span>
          </div>
        </Link>
      </div>
    </div>
  )
}
