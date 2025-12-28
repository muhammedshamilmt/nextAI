"use client"

import React from 'react'
import { 
  Calendar, 
  Download, 
  RefreshCw, 
  Plus, 
  ArrowUpRight, 
  ArrowDownRight,
  MoreHorizontal,
  Search,
  Globe,
  Users,
  MousePointer2,
  Eye,
  TrendingUp,
  ExternalLink,
  ChevronRight
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'

// Mock Data
const sessionData = [
  { time: '07:00', value: 2100 },
  { time: '08:00', value: 2400 },
  { time: '09:00', value: 1800 },
  { time: '10:00', value: 2800 },
  { time: '11:00', value: 2996 },
]

const orderData = [
  { time: '07:00', value: 1500 },
  { time: '08:00', value: 2000 },
  { time: '09:00', value: 3200 },
  { time: '10:00', value: 2800 },
  { time: '11:00', value: 3026 },
]

const growthData = [
  { name: 'Mon', impressions: 32000, followers: 15000 },
  { name: 'Tue', impressions: 28000, followers: 12000 },
  { name: 'Wed', impressions: 45000, followers: 20000 },
  { name: 'Thu', impressions: 38000, followers: 18000 },
  { name: 'Fri', impressions: 42000, followers: 22000 },
  { name: 'Sat', impressions: 48000, followers: 25000 },
  { name: 'Sun', impressions: 52000, followers: 28000 },
]

const trafficSources = [
  { name: 'Google', value: 49215, color: '#10b981', percentage: 85 },
  { name: 'Social Media', value: 28000, color: '#fbbf24', percentage: 55 },
  { name: 'Direct Message', value: 22789, color: '#6366f1', percentage: 40 },
]

const buyerProfileData = [
  { name: 'Male', value: 50.8, color: '#10b981' },
  { name: 'Female', value: 35.7, color: '#fbbf24' },
  { name: 'Others', value: 15.9, color: '#6366f1' },
]

const topCountries = [
  { name: 'United States', flag: '🇺🇸', users: '15,289', percentage: 73, color: '#6366f1' },
  { name: 'Europe', flag: '🇪🇺', users: '12,450', percentage: 64, color: '#10b981' },
  { name: 'Canada', flag: '🇨🇦', users: '8,120', percentage: 52, color: '#fbbf24' },
  { name: 'Australia', flag: '🇦🇺', users: '6,430', percentage: 40, color: '#f43f5e' },
]

const MiniSparkline = ({ data, color }: { data: any[], color: string }) => (
  <div className="h-20 w-full mt-4">
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <defs>
          <linearGradient id={`color-${color}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.2}/>
            <stop offset="95%" stopColor={color} stopOpacity={0}/>
          </linearGradient>
        </defs>
        <Area 
          type="monotone" 
          dataKey="value" 
          stroke={color} 
          strokeWidth={2.5} 
          fill={`url(#color-${color})`}
          dot={false} 
        />
      </AreaChart>
    </ResponsiveContainer>
  </div>
)

export default function AnalyticsPage() {
  return (
    <div className="w-full bg-[#f8fafc] min-h-screen dark:bg-[#020617] p-6 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-normal tracking-tight text-[#0f172a] dark:text-white">Reports</h1>
          <p className="text-gray-500 mt-1 text-sm font-normal">Gain actionable insights from your campaigns. Monitor performance metrics & track engagement.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 bg-[#065f46] text-white px-5 py-2.5 rounded-xl font-semibold text-xs hover:bg-[#064e3b] transition-all shadow-sm">
            <Plus className="w-4 h-4" />
            Create Campaign
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white dark:bg-[#0f172a] border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 font-semibold text-xs hover:bg-gray-50 dark:hover:bg-gray-800 transition-all shadow-sm">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Filter Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-white dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 rounded-2xl shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-100 dark:border-gray-800 cursor-pointer">
            <Calendar className="w-4 h-4 text-gray-400" />
            <span className="text-xs font-semibold text-gray-600 dark:text-gray-300">Apr 28, 2023 - Apr 30, 2023</span>
          </div>
          <button className="p-2.5 rounded-xl border border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all">
            <RefreshCw className="w-4 h-4 text-gray-400" />
          </button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search report..." 
            className="pl-10 pr-4 py-2 text-xs font-normal bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800 rounded-xl w-64 focus:outline-none focus:ring-1 focus:ring-[#065f46]"
          />
        </div>
      </div>

      {/* Top Cards Sparklines */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Online sessions', value: '2,996', change: '+20.8%', trend: 'up', data: sessionData, color: '#10b981' },
          { label: 'Orders from Marketing', value: '3,026', change: '+22.4%', trend: 'up', data: orderData, color: '#6366f1' },
          { label: 'Marketing Cost', value: '3,142', change: '+24.2%', trend: 'up', data: sessionData, color: '#fbbf24' },
        ].map((card, i) => (
          <div key={i} className="bg-white dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 rounded-[2rem] p-7 shadow-sm hover:shadow-md transition-all group overflow-hidden">
            <div className="flex items-start justify-between relative z-10">
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">{card.label}</p>
                <div className="text-4xl font-bold dark:text-white tracking-tight">{card.value}</div>
              </div>
              <div className={cn(
                "flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full",
                card.trend === 'up' ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10" : "bg-rose-50 text-rose-600 dark:bg-rose-500/10"
              )}>
                {card.trend === 'up' ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                {card.change}
              </div>
            </div>
            <MiniSparkline data={card.data} color={card.color} />
          </div>
        ))}
      </div>

      {/* Middle Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Growth Overview - Center Large */}
        <div className="lg:col-span-12 xl:col-span-8 bg-white dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 rounded-[2rem] p-8 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-semibold dark:text-white">Growth Overview</h3>
              <div className="flex items-center gap-4 mt-2">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#10b981]" />
                  <span className="text-xs font-medium text-gray-500">Impressions</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#6366f1]" />
                  <span className="text-xs font-medium text-gray-500">Followers</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:bg-gray-100 transition-colors">
                <TrendingUp className="w-4 h-4 text-gray-500" />
              </button>
              <button className="p-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:bg-gray-100 transition-colors">
                <MoreHorizontal className="w-4 h-4 text-gray-500" />
              </button>
            </div>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={growthData}>
                <defs>
                  <linearGradient id="colorImp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#94a3b8', fontWeight: 500 }}
                  dy={15}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#94a3b8', fontWeight: 500 }}
                  tickFormatter={(val) => `${val / 1000}k`}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', padding: '12px' }}
                  itemStyle={{ fontSize: '13px', fontWeight: '600' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="impressions" 
                  stroke="#10b981" 
                  strokeWidth={4} 
                  fillOpacity={1} 
                  fill="url(#colorImp)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="followers" 
                  stroke="#6366f1" 
                  strokeWidth={4} 
                  fillOpacity={0} 
                  strokeDasharray="6 6"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Buyers Profile - Right Donut */}
        <div className="lg:col-span-12 xl:col-span-4 bg-white dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 rounded-[2rem] p-8 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-semibold dark:text-white">Buyers Profile</h3>
            <button className="text-xs font-bold text-[#065f46] hover:text-[#064e3b] transition-colors">See details</button>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center relative min-h-[300px]">
             <div className="w-full h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={buyerProfileData}
                    cx="50%"
                    cy="50%"
                    innerRadius={75}
                    outerRadius={100}
                    paddingAngle={12}
                    cornerRadius={12}
                    dataKey="value"
                  >
                    {buyerProfileData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
              <div className="text-2xl font-bold dark:text-white">1,256</div>
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Buyers</div>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 mt-8">
            {buyerProfileData.map((item, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-2xl bg-gray-50 dark:bg-gray-800/50">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-300">{item.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold dark:text-white">{item.value}%</span>
                  <div className="w-12 h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${item.value}%`, backgroundColor: item.color }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Traffic Sources & Top Countries Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Stats Column */}
        <div className="lg:col-span-4 space-y-6">
          {/* Traffic Source */}
          <div className="bg-white dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 rounded-[2rem] p-8 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-semibold dark:text-white">Traffic Source</h3>
              <div className="flex bg-gray-100 dark:bg-gray-800 p-1.5 rounded-xl">
                <button className="px-4 py-1.5 text-[10px] font-bold rounded-lg bg-white dark:bg-gray-700 shadow-sm transition-all">Week</button>
                <button className="px-4 py-1.5 text-[10px] font-bold text-gray-400 hover:text-gray-600">Month</button>
              </div>
            </div>
            <div className="space-y-8">
              {trafficSources.map((source, i) => (
                <div key={i} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-600 dark:text-gray-300">{source.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold dark:text-white">{source.value.toLocaleString()}</span>
                      <span className="text-[10px] font-bold text-emerald-500 bg-emerald-50 px-1.5 py-0.5 rounded-md">+4%</span>
                    </div>
                  </div>
                  <div className="h-2.5 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(0,0,0,0.1)]" 
                      style={{ width: `${source.percentage}%`, backgroundColor: source.color }} 
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* New Customers Card - REDESIGNED */}
          <div className="bg-gradient-to-br from-[#065f46] to-[#064e3b] rounded-[2rem] p-8 text-white shadow-xl overflow-hidden relative group">
            <div className="absolute -top-10 -right-10 p-8 opacity-10 group-hover:scale-110 transition-transform duration-700">
              <Users className="w-48 h-48" />
            </div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-8">
                <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md">
                  <Users className="w-6 h-6 text-emerald-100" />
                </div>
                <div className="flex items-center gap-1.5 bg-emerald-400/20 px-3 py-1 rounded-full text-[11px] font-bold border border-emerald-400/30">
                  <TrendingUp className="w-3.5 h-3.5" />
                  +12.5%
                </div>
              </div>
              <p className="text-emerald-100/70 text-sm font-medium mb-1">Total Active Customers</p>
              <div className="text-5xl font-bold mb-8 tracking-tight">1,256</div>
              
              <div className="h-28 w-full -mx-2">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={sessionData}>
                    <defs>
                      <linearGradient id="customerGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#fff" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#fff" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <Area 
                      type="monotone" 
                      dataKey="value" 
                      stroke="#fff" 
                      strokeWidth={3} 
                      fill="url(#customerGradient)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              
              <div className="mt-6 pt-6 border-t border-white/10 flex items-center justify-between">
                <div className="text-xs text-emerald-100/50">Compared to last month</div>
                <div className="flex -space-x-2">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-6 h-6 rounded-full border-2 border-[#065f46] bg-emerald-200 overflow-hidden">
                      <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="user" />
                    </div>
                  ))}
                  <div className="w-6 h-6 rounded-full border-2 border-[#065f46] bg-emerald-800 flex items-center justify-center text-[8px] font-bold">
                    +8
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Map Column */}
        <div className="lg:col-span-8 bg-white dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 rounded-[2rem] p-8 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-semibold dark:text-white">Top country by active users</h3>
              <p className="text-gray-400 text-sm mt-1">Global distribution of your active user base.</p>
            </div>
            <div className="text-right">
               <div className="text-3xl font-bold dark:text-white tracking-tight">15,289</div>
               <div className="flex items-center justify-end gap-1.5 text-emerald-500 text-xs font-bold mt-1">
                 <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                 Active Live
               </div>
            </div>
          </div>

          <div className="flex-1 grid grid-cols-1 xl:grid-cols-2 gap-10 items-center">
            {/* Stylized Map Placeholder */}
            <div className="relative aspect-square md:aspect-video xl:aspect-square bg-gray-50 dark:bg-gray-800/20 rounded-[2.5rem] overflow-hidden group border border-gray-100 dark:border-gray-800">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-full opacity-40 dark:opacity-20 pointer-events-none p-10">
                   <svg viewBox="0 0 800 400" className="w-full h-full fill-current text-gray-300 dark:text-gray-600">
                     <circle cx="200" cy="150" r="40" className="opacity-40" />
                     <circle cx="400" cy="180" r="60" className="opacity-20" />
                     <circle cx="600" cy="140" r="30" className="opacity-30" />
                     <path d="M100 200 Q 200 100 400 200 T 700 200" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                   </svg>
                </div>
                {/* Hotspots */}
                <div className="absolute top-1/4 left-1/4 group-hover:scale-110 transition-transform cursor-pointer">
                  <div className="relative">
                    <div className="w-5 h-5 bg-[#6366f1] rounded-full animate-ping absolute inset-0" />
                    <div className="w-5 h-5 bg-[#6366f1] rounded-full border-2 border-white dark:border-gray-900 shadow-lg" />
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 bg-white dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 px-4 py-2 rounded-xl shadow-2xl whitespace-nowrap z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">United States</div>
                      <div className="text-sm font-bold dark:text-white">15,289 Users</div>
                    </div>
                  </div>
                </div>
                <div className="absolute top-1/2 left-1/2 group-hover:scale-110 transition-transform cursor-pointer">
                  <div className="relative">
                    <div className="w-4 h-4 bg-[#10b981] rounded-full border-2 border-white dark:border-gray-900 shadow-md" />
                  </div>
                </div>
                <div className="absolute bottom-1/3 right-1/4 group-hover:scale-110 transition-transform cursor-pointer">
                  <div className="relative">
                    <div className="w-4 h-4 bg-[#fbbf24] rounded-full border-2 border-white dark:border-gray-900 shadow-md" />
                  </div>
                </div>
              </div>
              <div className="absolute bottom-6 right-6 flex gap-2">
                <button className="w-10 h-10 rounded-xl bg-white dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-800 transition-all shadow-lg active:scale-95">+</button>
                <button className="w-10 h-10 rounded-xl bg-white dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-800 transition-all shadow-lg active:scale-95">-</button>
              </div>
            </div>

            {/* Country List */}
            <div className="space-y-7">
              {topCountries.map((country, i) => (
                <div key={i} className="flex items-center gap-5 group cursor-pointer">
                  <div className="w-12 h-12 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-800 flex items-center justify-center text-2xl group-hover:scale-110 transition-all shadow-sm">
                    {country.flag}
                  </div>
                  <div className="flex-1 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-base font-semibold text-gray-700 dark:text-gray-200">{country.name}</span>
                        <span className="text-xs text-gray-400 font-medium">{country.users} Active Users</span>
                      </div>
                      <span className="text-sm font-bold dark:text-white">{country.percentage}%</span>
                    </div>
                    <div className="h-3 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all duration-1000 shadow-sm" 
                        style={{ width: `${country.percentage}%`, backgroundColor: country.color }} 
                      />
                    </div>
                  </div>
                </div>
              ))}
              <button className="w-full py-4 rounded-2xl border border-gray-100 dark:border-gray-800 text-xs font-bold text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-700 transition-all flex items-center justify-center gap-2 group">
                View Full Geographic Report
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
