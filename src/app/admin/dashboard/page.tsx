"use client"

import React from 'react'
import { 
  Plus, 
  ArrowUpRight, 
  MoreHorizontal, 
  Play, 
  Clock, 
  Square,
  ChevronRight,
  TrendingUp,
  Users as UsersIcon,
  CheckCircle2,
  Activity
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts'

const stats = [
  { label: 'Total Projects', value: '24', change: '+12% from last month', icon: TrendingUp, active: true },
  { label: 'Ended Projects', value: '10', change: '+2 new this week', icon: CheckCircle2, active: false },
  { label: 'Running Projects', value: '12', change: '4 active now', icon: Activity, active: false },
  { label: 'Pending Project', value: '2', change: 'Awaiting review', icon: Clock, active: false },
]

const teamMembers = [
  { name: 'Alexandra Deff', role: 'Working on Github Project Repository', status: 'Completed', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alexandra' },
  { name: 'Edwin Adenike', role: 'Working on Integrate User Authentication System', status: 'In Progress', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Edwin' },
  { name: 'Isaac Oluwatemilorun', role: 'Working on Develop Search and Filter Functionality', status: 'Pending', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Isaac' },
  { name: 'David Oshodi', role: 'Working on Responsive Layout for Homepage', status: 'In Progress', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David' },
]

const projects = [
  { name: 'Develop API Endpoints', date: 'Nov 26, 2024', color: 'bg-blue-500' },
  { name: 'Onboarding Flow', date: 'Nov 30, 2024', color: 'bg-emerald-500' },
  { name: 'Build Dashboard', date: 'Nov 30, 2024', color: 'bg-orange-500' },
  { name: 'Optimize Page Load', date: 'Dec 5, 2024', color: 'bg-yellow-500' },
  { name: 'Cross-Browser Testing', date: 'Dec 6, 2024', color: 'bg-purple-500' },
]

const analyticsData = [
  { name: 'Mon', value: 400 },
  { name: 'Tue', value: 300 },
  { name: 'Wed', value: 600 },
  { name: 'Thu', value: 800 },
  { name: 'Fri', value: 500 },
  { name: 'Sat', value: 900 },
  { name: 'Sun', value: 700 },
]

export default function DashboardPage() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-bold mb-1 dark:text-white">Dashboard</h1>
          <p className="text-gray-400 text-xs">Plan, prioritize, and accomplish your tasks with ease.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 bg-[#111827] dark:bg-white dark:text-black text-white px-4 py-2 rounded-xl font-bold text-xs hover:opacity-90 transition-all">
            <Plus className="w-3.5 h-3.5" />
            Add Project
          </button>
          <button className="px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-800 dark:text-gray-400 font-bold text-xs hover:bg-gray-50 dark:hover:bg-gray-900 transition-all">
            Import Data
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div 
            key={i} 
            whileHover={{ y: -4, scale: 1.02 }}
            className={cn(
              "p-5 rounded-[1.5rem] border transition-all duration-300 cursor-pointer",
              stat.active 
                ? "bg-[#14532d] border-[#14532d] text-white shadow-xl shadow-[#14532d]/20" 
                : "bg-white dark:bg-[#0f172a]/50 dark:border-gray-800 border-gray-100 hover:border-[#10b981]/30"
            )}
          >
            <div className="flex items-center justify-between mb-3">
              <span className={cn("text-[10px] font-bold uppercase tracking-wider", stat.active ? "text-white/60" : "text-gray-400")}>{stat.label}</span>
              <div className={cn(
                "w-7 h-7 rounded-full flex items-center justify-center border",
                stat.active ? "border-white/20 bg-white/10" : "border-gray-100 dark:border-gray-800"
              )}>
                <stat.icon className={cn("w-3.5 h-3.5", stat.active ? "text-white" : "text-gray-600 dark:text-gray-400")} />
              </div>
            </div>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-3xl font-bold tracking-tight dark:text-white">{stat.value}</span>
            </div>
            <div className="flex items-center gap-1">
              <span className={cn("text-[10px] font-medium", stat.active ? "text-white/60" : "text-gray-400")}>{stat.change}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts & Lists Section */}
      <div className="grid grid-cols-12 gap-5">
        {/* Project Analytics */}
        <div className="col-span-12 lg:col-span-7 bg-white dark:bg-[#0f172a]/50 border border-gray-100 dark:border-gray-800 rounded-[1.5rem] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-sm dark:text-white">Project Analytics</h3>
            <button className="text-gray-400 hover:text-gray-900 dark:hover:text-white">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analyticsData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" opacity={0.1} />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#9ca3af' }}
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1f2937', 
                    border: 'none', 
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: '#fff'
                  }}
                  itemStyle={{ color: '#10b981' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#10b981" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorValue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Reminders */}
        <div className="col-span-12 lg:col-span-5 bg-white dark:bg-[#0f172a]/50 border border-gray-100 dark:border-gray-800 rounded-[1.5rem] p-6 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-sm dark:text-white">Upcoming Tasks</h3>
          </div>
          <div className="space-y-4 mb-6">
            <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800">
              <h4 className="text-sm font-bold dark:text-white mb-1">Meeting with Arc Company</h4>
              <p className="text-[10px] text-gray-400">Today • 02:00 pm - 04:00 pm</p>
            </div>
            <div className="p-4 rounded-xl border border-dashed border-gray-200 dark:border-gray-800 flex items-center justify-center cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-900/30 transition-colors">
              <span className="text-[10px] font-bold text-gray-400">Add New Reminder</span>
            </div>
          </div>
          <button className="mt-auto w-full bg-[#14532d] text-white py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
            <div className="w-4 h-4 bg-white/20 rounded flex items-center justify-center">
              <Play className="w-2 h-2 fill-white text-white ml-0.5" />
            </div>
            Start Workspace
          </button>
        </div>

        {/* Team Collaboration */}
        <div className="col-span-12 lg:col-span-8 bg-white dark:bg-[#0f172a]/50 border border-gray-100 dark:border-gray-800 rounded-[1.5rem] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-sm dark:text-white">Team Collaboration</h3>
            <button className="flex items-center gap-1.5 px-3 py-1 rounded-full border border-gray-100 dark:border-gray-800 text-[10px] font-bold hover:bg-gray-50 dark:hover:bg-gray-900 dark:text-white transition-colors">
              <Plus className="w-2.5 h-2.5" />
              Add Member
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {teamMembers.map((member, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors">
                <div className="flex items-center gap-3">
                  <img src={member.avatar} alt="" className="w-8 h-8 rounded-full border border-gray-100 dark:border-gray-800 shadow-sm" />
                  <div>
                    <h4 className="text-[11px] font-bold dark:text-white">{member.name}</h4>
                    <p className="text-[9px] text-gray-400 truncate max-w-[120px]">{member.role.split('on ')[1]}</p>
                  </div>
                </div>
                <div className={cn(
                  "px-2 py-0.5 rounded-md text-[9px] font-bold",
                  member.status === 'Completed' ? "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600" :
                  member.status === 'In Progress' ? "bg-orange-50 dark:bg-orange-900/20 text-orange-600" :
                  "bg-rose-50 dark:bg-rose-900/20 text-rose-600"
                )}>
                  {member.status}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Time Tracker */}
        <div className="col-span-12 lg:col-span-4 bg-gradient-to-br from-gray-900 to-black dark:from-[#111827] dark:to-black rounded-[1.5rem] p-6 text-white relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#10b981]/10 rounded-full -mr-10 -mt-10 blur-2xl group-hover:bg-[#10b981]/20 transition-all duration-500" />
          <div className="relative z-10 flex flex-col h-full">
            <h3 className="font-bold text-white/40 text-xs mb-6">Session Tracker</h3>
            <div className="flex flex-col items-center justify-center flex-1 space-y-6">
              <div className="text-4xl font-bold tracking-tighter tabular-nums">01:24:08</div>
              <div className="flex items-center gap-3">
                <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                  <Square className="w-3.5 h-3.5 fill-white text-white" />
                </button>
                <button className="w-10 h-10 rounded-full bg-[#ef4444] flex items-center justify-center hover:bg-rose-600 transition-colors shadow-lg shadow-rose-500/30">
                  <Clock className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
