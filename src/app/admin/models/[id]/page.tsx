"use client"

import React from 'react'
import { useParams, useRouter } from 'next/navigation'
import { 
  ArrowLeft, 
  Settings, 
  Activity, 
  Zap, 
  Clock, 
  AlertCircle,
  CreditCard,
  RefreshCw,
  Calendar,
  MoreVertical
} from 'lucide-react'
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts'
import { UsageGauge } from '@/components/UsageGauge'
import { cn } from '@/lib/utils'

const analyticsData = [
  { name: 'Mon', value: 1200 },
  { name: 'Tue', value: 1900 },
  { name: 'Wed', value: 1500 },
  { name: 'Thu', value: 2400 },
  { name: 'Fri', value: 2100 },
  { name: 'Sat', value: 1300 },
  { name: 'Sun', value: 900 },
]

export default function ModelDetailPage() {
  const params = useParams()
  const router = useRouter()
  const modelId = params.id as string

  // Mock model data
  const model = {
    id: modelId,
    name: modelId.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' '),
    provider: modelId.includes('gpt') ? 'OpenAI' : modelId.includes('claude') ? 'Anthropic' : 'Google',
    status: 'Active',
    logo: modelId.includes('gpt') ? '🤖' : modelId.includes('claude') ? '🎨' : '💎',
    apiRequests: '1,240,500',
    avgLatency: '340ms',
    errorRate: '0.02%',
    cost: '$142.50',
    plan: 'Enterprise Pro',
    renewalDate: 'Jan 15, 2026'
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => router.back()}
            className="p-3 rounded-xl bg-white dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 text-gray-500 hover:text-gray-900 dark:hover:text-white transition-all shadow-sm group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          </button>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-3xl font-normal dark:text-white">{model.name}</h1>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {model.status}
              </div>
            </div>
            <p className="text-gray-500 text-sm">Provider: <span className="text-gray-900 dark:text-gray-300 font-medium">{model.provider}</span> • ID: <span className="font-mono text-xs">{model.id}</span></p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 font-semibold text-sm hover:bg-white dark:hover:bg-gray-800 transition-all shadow-sm">
            <Settings className="w-4 h-4" />
            Config
          </button>
          <button className="bg-[#10b981] text-white px-6 py-2.5 rounded-xl font-semibold text-sm shadow-lg shadow-[#10b981]/20 hover:bg-[#0ea876] transition-all flex items-center gap-2">
            <Activity className="w-4 h-4" />
            Live Logs
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Requests', value: model.apiRequests, icon: Zap, color: 'text-amber-500' },
          { label: 'Avg Latency', value: model.avgLatency, icon: Clock, color: 'text-blue-500' },
          { label: 'Error Rate', value: model.errorRate, icon: AlertCircle, color: 'text-rose-500' },
          { label: 'Monthly Cost', value: model.cost, icon: CreditCard, color: 'text-emerald-500' },
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 rounded-[2rem] p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className={cn("w-10 h-10 rounded-xl bg-gray-50 dark:bg-gray-800 flex items-center justify-center", stat.color)}>
                <stat.icon className="w-5 h-5" />
              </div>
              <span className="text-sm font-normal text-gray-500 dark:text-gray-400">{stat.label}</span>
            </div>
            <div className="text-2xl font-semibold dark:text-white tracking-tight">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Usage Gauge (Matched to Image) */}
        <div className="col-span-12 lg:col-span-4">
          <UsageGauge 
            value={68}
            total={30000}
            used={19040}
            label="summaries"
            planName="Professional"
          />
        </div>

        {/* Analytics Chart */}
        <div className="col-span-12 lg:col-span-8 bg-white dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 rounded-[2rem] p-8 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-normal dark:text-white">Request Volume</h3>
              <p className="text-gray-400 text-xs">Model usage over the last 7 days</p>
            </div>
            <select className="bg-gray-50 dark:bg-gray-800 border-none rounded-lg text-xs font-semibold px-3 py-1.5 focus:ring-0">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analyticsData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" className="dark:stroke-gray-800/50" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#94a3b8', fontWeight: 600 }}
                  dy={10}
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1e293b', 
                    border: 'none', 
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorValue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Payment & Renewal Details */}
        <div className="col-span-12 bg-white dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 rounded-[2rem] p-8 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-normal dark:text-white">Payment & Renewal</h3>
            <button className="text-gray-400 hover:text-gray-600 transition-colors">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center text-emerald-600">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Next Renewal</p>
                <p className="text-lg font-semibold dark:text-white">{model.renewalDate}</p>
                <p className="text-gray-400 text-xs mt-1">Automatic renewal enabled</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center text-blue-600">
                <RefreshCw className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Current Plan</p>
                <p className="text-lg font-semibold dark:text-white">{model.plan}</p>
                <p className="text-gray-400 text-xs mt-1">$499/month, billed annually</p>
              </div>
            </div>

            <div className="flex items-center justify-end">
              <div className="flex flex-col gap-2 w-full md:w-auto">
                <button className="bg-[#1e293b] dark:bg-white text-white dark:text-[#1e293b] px-8 py-3 rounded-xl font-semibold text-sm hover:opacity-90 transition-all shadow-lg">
                  Manage Subscription
                </button>
                <button className="text-gray-500 hover:text-gray-900 dark:hover:text-white font-semibold text-sm px-8 py-3">
                  Download Invoice
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
