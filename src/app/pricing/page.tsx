"use client"

import React, { useState } from 'react'
import { 
  Check, 
  HelpCircle, 
  Zap, 
  Shield, 
  Cpu, 
  Globe, 
  ArrowRight,
  Sparkles,
  Layers,
  BarChart3,
  Users2
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { FAQ } from '@/components/FAQ'
import { FinalCTA } from '@/components/FinalCTA'

const PricingHero = () => {
  return (
    <div className="pt-32 pb-20 text-center relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(16,185,129,0.1),transparent_50%)] pointer-events-none" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#10b981]/10 border border-[#10b981]/20 text-[#10b981] text-[12px] font-bold mb-6">
            Simple, Transparent Pricing
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
            Scale your <span className="text-[#10b981]">engineering</span> <br />
            without limits
          </h1>
          <p className="text-white/40 text-lg max-w-2xl mx-auto leading-relaxed">
            Choose the plan that's right for your team. From early-stage startups to global enterprises, we've got you covered.
          </p>
        </motion.div>
      </div>
    </div>
  )
}

const Toggle = ({ enabled, setEnabled }: { enabled: boolean; setEnabled: (v: boolean) => void }) => {
  return (
    <div className="flex items-center justify-center gap-4 mb-16">
      <span className={`text-sm font-medium transition-colors ${!enabled ? 'text-white' : 'text-white/40'}`}>Monthly</span>
      <button
        onClick={() => setEnabled(!enabled)}
        className="w-14 h-7 bg-white/5 border border-white/10 rounded-full p-1 relative transition-colors hover:border-white/20"
      >
        <motion.div
          animate={{ x: enabled ? 28 : 0 }}
          className="w-5 h-5 bg-[#10b981] rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)]"
        />
      </button>
      <div className="flex items-center gap-2">
        <span className={`text-sm font-medium transition-colors ${enabled ? 'text-white' : 'text-white/40'}`}>Yearly</span>
        <span className="px-2 py-0.5 rounded-md bg-[#10b981]/10 text-[#10b981] text-[10px] font-bold border border-[#10b981]/20">
          Save 20%
        </span>
      </div>
    </div>
  )
}

const PricingCard = ({ 
  plan, 
  isYearly 
}: { 
  plan: any, 
  isYearly: boolean 
}) => {
  const price = isYearly ? Math.floor(plan.monthlyPrice * 0.8) : plan.monthlyPrice

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className={`relative p-8 rounded-[32px] border ${plan.popular ? 'border-[#10b981]/40 bg-[#10b981]/[0.02]' : 'border-white/10 bg-white/[0.02]'} backdrop-blur-sm flex flex-col h-full`}
    >
      {plan.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#10b981] text-black text-[10px] font-bold px-4 py-1 rounded-full shadow-[0_0_20px_rgba(16,185,129,0.3)]">
          MOST POPULAR
        </div>
      )}

      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center border border-white/10 bg-white/5 text-white/60`}>
            {plan.icon}
          </div>
          <h3 className="text-xl font-bold text-white">{plan.name}</h3>
        </div>
        <p className="text-white/40 text-sm leading-relaxed min-h-[40px]">
          {plan.description}
        </p>
      </div>

      <div className="mb-8">
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-bold text-white">${price}</span>
          <span className="text-white/40 text-sm">/mo</span>
        </div>
        <p className="text-white/20 text-[11px] mt-1">
          {isYearly ? `Billed $${price * 12} annually` : 'Billed monthly'}
        </p>
      </div>

      <div className="space-y-4 mb-10 flex-1">
        {plan.features.map((feature: string, i: number) => (
          <div key={i} className="flex items-start gap-3">
            <div className="mt-1 w-4 h-4 rounded-full bg-[#10b981]/10 flex items-center justify-center border border-[#10b981]/20">
              <Check className="w-2.5 h-2.5 text-[#10b981]" />
            </div>
            <span className="text-[13px] text-white/70">{feature}</span>
          </div>
        ))}
      </div>

      <Button 
        className={`w-full py-6 rounded-2xl font-bold transition-all duration-300 group ${
          plan.popular 
            ? 'bg-[#10b981] hover:bg-[#10b981]/90 text-black shadow-[0_0_20px_rgba(16,185,129,0.2)]' 
            : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
        }`}
      >
        <span className="flex items-center gap-2">
          {plan.cta}
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </span>
      </Button>
    </motion.div>
  )
}

const ComparisonTable = () => {
  const features = [
    { name: 'AI Code Generation', free: true, pro: true, ent: true },
    { name: 'Custom Code Snippets', free: '10 snippets', pro: 'Unlimited', ent: 'Unlimited' },
    { name: 'Team Collaboration', free: false, pro: 'Up to 20', ent: 'Unlimited' },
    { name: 'Advanced Analytics', free: false, pro: true, ent: true },
    { name: 'SSO & SAML', free: false, pro: false, ent: true },
    { name: '24/7 Dedicated Support', free: false, pro: 'Priority', ent: 'Dedicated Manager' },
    { name: 'Custom Integrations', free: false, pro: true, ent: true },
    { name: 'SLA Guarantee', free: false, pro: false, ent: true },
  ]

  return (
    <div className="mt-40 mb-32 hidden md:block">
      <h2 className="text-3xl font-bold text-white text-center mb-16">Compare features</h2>
      <div className="max-w-5xl mx-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-white/10">
              <th className="py-6 text-left text-sm font-bold text-white/40">Feature</th>
              <th className="py-6 text-center text-sm font-bold text-white">Starter</th>
              <th className="py-6 text-center text-sm font-bold text-[#10b981]">Pro</th>
              <th className="py-6 text-center text-sm font-bold text-white">Enterprise</th>
            </tr>
          </thead>
          <tbody>
            {features.map((feature, i) => (
              <tr key={i} className="border-b border-white/5 group hover:bg-white/[0.02] transition-colors">
                <td className="py-5 text-sm text-white/60 flex items-center gap-2">
                  {feature.name}
                  <HelpCircle className="w-3.5 h-3.5 text-white/20 cursor-help" />
                </td>
                <td className="py-5 text-center text-sm">
                  {typeof feature.free === 'boolean' ? (
                    feature.free ? <Check className="w-4 h-4 text-[#10b981] mx-auto" /> : <div className="w-1.5 h-[1px] bg-white/20 mx-auto" />
                  ) : <span className="text-white/40">{feature.free}</span>}
                </td>
                <td className="py-5 text-center text-sm">
                  {typeof feature.pro === 'boolean' ? (
                    feature.pro ? <Check className="w-4 h-4 text-[#10b981] mx-auto" /> : <div className="w-1.5 h-[1px] bg-white/20 mx-auto" />
                  ) : <span className="text-white/80">{feature.pro}</span>}
                </td>
                <td className="py-5 text-center text-sm">
                  {typeof feature.ent === 'boolean' ? (
                    feature.ent ? <Check className="w-4 h-4 text-[#10b981] mx-auto" /> : <div className="w-1.5 h-[1px] bg-white/20 mx-auto" />
                  ) : <span className="text-white/40">{feature.ent}</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false)

  const plans = [
    {
      name: 'Starter',
      monthlyPrice: 0,
      description: 'Perfect for side projects and individual developers.',
      icon: <Zap className="w-5 h-5" />,
      features: [
        '100 AI completions / mo',
        'Basic code analysis',
        'Standard VS Code extension',
        'Community support',
        'Public repos only'
      ],
      cta: 'Get Started Free',
      popular: false
    },
    {
      name: 'Professional',
      monthlyPrice: 29,
      description: 'The standard for professional developers and growing teams.',
      icon: <Layers className="w-5 h-5" />,
      features: [
        'Unlimited AI completions',
        'Advanced security scanning',
        'Multi-language support',
        'Priority email support',
        'Private repos support',
        'Team dashboards',
        'Custom snippets'
      ],
      cta: 'Try Pro Free',
      popular: true
    },
    {
      name: 'Enterprise',
      monthlyPrice: 99,
      description: 'Advanced features, security, and support for organizations.',
      icon: <Shield className="w-5 h-5" />,
      features: [
        'Everything in Professional',
        'SSO & SAML Auth',
        'Custom AI model training',
        'On-premise options',
        'Dedicated success manager',
        'Compliance reports',
        'Unlimited team members'
      ],
      cta: 'Contact Sales',
      popular: false
    }
  ]

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#10b981]/30 overflow-x-hidden">
      <Navbar />
      
      <PricingHero />

      <section className="pb-40 px-6 relative">
        <div className="container mx-auto">
          <Toggle enabled={isYearly} setEnabled={setIsYearly} />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, i) => (
              <PricingCard key={i} plan={plan} isYearly={isYearly} />
            ))}
          </div>

          <ComparisonTable />
          
          <div className="mt-40">
            <FAQ />
          </div>
        </div>

        {/* Background blobs */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-[#10b981]/5 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#10b981]/5 rounded-full blur-[150px] -z-10" />
      </section>

      <FinalCTA />
      <Footer />
    </main>
  )
}
