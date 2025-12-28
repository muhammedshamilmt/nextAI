"use client"

import React, { useState } from 'react'
import { 
  Check, 
  Zap, 
  Shield, 
  Layers, 
  CreditCard, 
  Clock, 
  ChevronRight,
  Download,
  ArrowUpRight,
  Star,
  Activity,
  Calendar,
  Wallet
} from 'lucide-react'
import { UsageGauge } from '@/components/UsageGauge'
import { cn } from '@/lib/utils'

const INVOICES = [
  { id: 'INV-2025-012', date: 'Dec 15, 2025', amount: '$499.00', status: 'Paid', method: '•••• 4242' },
  { id: 'INV-2025-011', date: 'Nov 15, 2025', amount: '$499.00', status: 'Paid', method: '•••• 4242' },
  { id: 'INV-2025-010', date: 'Oct 15, 2025', amount: '$499.00', status: 'Paid', method: '•••• 4242' },
]

export default function PaymentsPage() {
  const [isYearly, setIsYearly] = useState(true)

  const plans = [
    {
      name: 'Starter',
      price: isYearly ? 0 : 0,
      description: 'Ideal for individuals and small side projects.',
      icon: Zap,
      features: ['100 AI completions / mo', 'Standard support', 'Public repos only'],
      current: false,
    },
    {
      name: 'Professional',
      price: isYearly ? 29 : 35,
      description: 'The best for growing teams and serious devs.',
      icon: Layers,
      features: ['Unlimited AI completions', 'Priority support', 'Private repos support', 'Team dashboards'],
      current: true,
      popular: true
    },
    {
      name: 'Enterprise',
      price: isYearly ? 99 : 129,
      description: 'Custom solutions for large organizations.',
      icon: Shield,
      features: ['Custom AI training', 'SLA Guarantee', 'Dedicated manager', 'SSO & SAML Auth'],
      current: false,
    }
  ]

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-normal tracking-tight dark:text-white mb-2">Subscription & Billing</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm flex items-center gap-2">
            Manage your plan, usage, and billing preferences.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 font-semibold text-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-all">
            <Wallet className="w-4 h-4" />
            Payment Methods
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Usage Overview (Matched to Image Style) */}
        <div className="col-span-12 lg:col-span-5">
          <UsageGauge 
            value={68}
            total={30000}
            used={19040}
            label="summaries"
            planName="Professional"
          />
        </div>

        {/* Current Plan Summary Card */}
        <div className="col-span-12 lg:col-span-7 bg-white dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 rounded-[2.5rem] p-8 shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 p-8">
            <div className="w-20 h-20 bg-emerald-500/5 rounded-full blur-3xl" />
          </div>
          
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-600">
                <Star className="w-6 h-6 fill-emerald-600/20" />
              </div>
              <div>
                <h3 className="text-xl font-semibold dark:text-white">Professional Plan</h3>
                <p className="text-gray-400 text-xs uppercase tracking-widest font-bold">Active Subscription</p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-8">
              <div>
                <p className="text-gray-400 text-xs mb-1">Monthly Cost</p>
                <p className="text-2xl font-bold dark:text-white">$29.00</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs mb-1">Renewal Date</p>
                <p className="text-lg font-semibold dark:text-white">Jan 15, 2026</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs mb-1">Status</p>
                <div className="flex items-center gap-1.5 text-emerald-500 font-bold text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Active
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-gray-50 dark:border-gray-800/50">
            <button className="flex-1 bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-6 py-3.5 rounded-2xl font-bold text-sm hover:opacity-90 transition-all shadow-xl">
              Manage Billing
            </button>
            <button className="flex-1 bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-6 py-3.5 rounded-2xl font-bold text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-all border border-transparent dark:border-gray-700">
              Change Plan
            </button>
          </div>
        </div>

        {/* Upgrade Plans Grid */}
        <div className="col-span-12 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-normal dark:text-white">Upgrade your potential</h2>
            <div className="flex items-center gap-4 p-1.5 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-gray-800">
              <button 
                onClick={() => setIsYearly(false)}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs font-bold transition-all",
                  !isYearly ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm" : "text-gray-400"
                )}
              >
                Monthly
              </button>
              <button 
                onClick={() => setIsYearly(true)}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5",
                  isYearly ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm" : "text-gray-400"
                )}
              >
                Yearly
                <span className="text-[9px] bg-emerald-500/10 text-emerald-500 px-1.5 py-0.5 rounded-md">Save 20%</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div 
                key={plan.name}
                className={cn(
                  "bg-white dark:bg-[#0f172a] border rounded-[2.5rem] p-8 shadow-sm flex flex-col relative transition-all duration-300",
                  plan.current ? "border-emerald-500/30 ring-4 ring-emerald-500/5" : "border-gray-100 dark:border-gray-800",
                  plan.popular && "scale-[1.02] z-10"
                )}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-[10px] font-bold px-4 py-1.5 rounded-full shadow-lg shadow-emerald-500/20">
                    MOST POPULAR
                  </div>
                )}
                {plan.current && (
                  <div className="absolute top-6 right-6 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold uppercase tracking-wider border border-emerald-100 dark:border-emerald-500/20">
                    Current
                  </div>
                )}

                <div className="mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-gray-500 dark:text-gray-400 mb-6 border border-gray-100 dark:border-gray-700/50">
                    <plan.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold dark:text-white mb-2">{plan.name}</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">{plan.description}</p>
                </div>

                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold dark:text-white">${plan.price}</span>
                    <span className="text-gray-400 text-sm font-medium">/mo</span>
                  </div>
                </div>

                <div className="space-y-4 flex-1 mb-10">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center border border-emerald-100 dark:border-emerald-500/20">
                        <Check className="w-3 h-3 text-emerald-500" />
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>

                <button 
                  className={cn(
                    "w-full py-4 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-2",
                    plan.current 
                      ? "bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed" 
                      : plan.popular
                        ? "bg-emerald-500 text-white hover:bg-emerald-600 shadow-lg shadow-emerald-500/20"
                        : "border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                  )}
                  disabled={plan.current}
                >
                  {plan.current ? 'Current Plan' : `Get ${plan.name}`}
                  {!plan.current && <ArrowUpRight className="w-4 h-4" />}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Billing History Table */}
        <div className="col-span-12 bg-white dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 rounded-[2.5rem] p-8 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-normal dark:text-white">Billing History</h2>
            <button className="text-sm font-bold text-emerald-500 hover:text-emerald-600 transition-colors">
              View All
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-50 dark:border-gray-800/50">
                  <th className="text-left py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Invoice</th>
                  <th className="text-left py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Date</th>
                  <th className="text-left py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Amount</th>
                  <th className="text-left py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Status</th>
                  <th className="text-left py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Method</th>
                  <th className="text-right py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Action</th>
                </tr>
              </thead>
              <tbody>
                {INVOICES.map((invoice) => (
                  <tr key={invoice.id} className="group hover:bg-gray-50 dark:hover:bg-white/[0.02] transition-colors border-b border-gray-50 dark:border-gray-800/50 last:border-0">
                    <td className="py-5 font-medium dark:text-white">{invoice.id}</td>
                    <td className="py-5 text-gray-500 dark:text-gray-400">{invoice.date}</td>
                    <td className="py-5 font-semibold dark:text-white">{invoice.amount}</td>
                    <td className="py-5">
                      <span className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
                        {invoice.status}
                      </span>
                    </td>
                    <td className="py-5 text-gray-500 dark:text-gray-400">{invoice.method}</td>
                    <td className="py-5 text-right">
                      <button className="p-2 rounded-lg text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-all">
                        <Download className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
