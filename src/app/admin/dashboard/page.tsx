"use client"

import React from 'react'
import { 
  Plus, 
  ArrowUpRight, 
  MoreHorizontal, 
  Play, 
  Clock, 
  Square,
  Video,
  Pause,
  Circle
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
  PieChart,
  Pie,
  Cell
} from 'recharts'

const stats = [
  { label: 'Total Projects', value: '24', change: 'Increased from last month', active: true },
  { label: 'Ended Projects', value: '10', change: 'Increased from last month', active: false },
  { label: 'Running Projects', value: '12', change: 'Increased from last month', active: false },
  { label: 'Pending Project', value: '2', change: 'On Discuss', active: false },
]

const teamMembers = [
  { name: 'Alexandra Deff', role: 'Working on Github Project Repository', status: 'Completed', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alexandra' },
  { name: 'Edwin Adenike', role: 'Working on Integrate User Authentication System', status: 'In Progress', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Edwin' },
  { name: 'Isaac Oluwatemilorun', role: 'Working on Develop Search and Filter Functionality', status: 'Pending', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Isaac' },
  { name: 'David Oshodi', role: 'Working on Responsive Layout for Homepage', status: 'In Progress', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David' },
]

const projectsList = [
  { name: 'Develop API Endpoints', date: 'Nov 26, 2024', icon: '⚡' },
  { name: 'Onboarding Flow', date: 'Nov 28, 2024', icon: '🌊' },
  { name: 'Build Dashboard', date: 'Nov 30, 2024', icon: '🏗️' },
  { name: 'Optimize Page Load', date: 'Dec 5, 2024', icon: '🚀' },
  { name: 'Cross-Browser Testing', date: 'Dec 6, 2024', icon: '🧪' },
]

const analyticsData = [
  { name: 'S', value: 40, type: 'striped' },
  { name: 'M', value: 70, type: 'solid' },
  { name: 'T', value: 55, type: 'light' },
  { name: 'W', value: 90, type: 'dark' },
  { name: 'T', value: 65, type: 'striped' },
  { name: 'F', value: 50, type: 'light' },
  { name: 'S', value: 45, type: 'striped' },
]

const progressData = [
  { name: 'Completed', value: 41, color: '#065f46' },
  { name: 'In Progress', value: 30, color: '#064e3b' },
  { name: 'Pending', value: 29, color: '#e5e7eb' },
]

export default function DashboardPage() {
  return (
    <div className="w-full bg-[#f8fafc] min-h-screen dark:bg-[#020617] space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#0f172a] dark:text-white">Dashboard</h1>
          <p className="text-gray-500 mt-1 text-sm">Plan, prioritize, and accomplish your tasks with ease.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 bg-[#065f46] text-white px-4 py-2 rounded-full font-semibold text-xs hover:bg-[#064e3b] transition-all shadow-sm">
            <Plus className="w-3.5 h-3.5" />
            Add Project
          </button>
          <button className="px-4 py-2 rounded-full border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 font-semibold text-xs hover:bg-white dark:hover:bg-gray-900 transition-all">
            Import Data
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div 
            key={i} 
            className={cn(
              "p-5 rounded-[1.5rem] border transition-all duration-300 relative overflow-hidden h-36 flex flex-col justify-between shadow-sm",
              stat.active 
                ? "bg-gradient-to-br from-[#065f46] to-[#10b981] border-transparent text-white" 
                : "bg-white dark:bg-[#0f172a] border-gray-100 dark:border-gray-800"
            )}
          >
            <div className="flex items-start justify-between">
              <span className={cn("text-sm font-semibold", stat.active ? "text-white/80" : "text-gray-900 dark:text-gray-100")}>{stat.label}</span>
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center transition-colors shadow-sm",
                stat.active ? "bg-white/20" : "bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700"
              )}>
                <ArrowUpRight className={cn("w-4 h-4", stat.active ? "text-white" : "text-gray-600 dark:text-gray-300")} />
              </div>
            </div>
            <div>
              <div className="text-3xl font-semibold tracking-tight mb-1">{stat.value}</div>
              <div className="flex items-center gap-1.5">
                {!stat.active && (
                  <div className="w-4 h-4 rounded bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-[8px] font-semibold text-gray-400">
                    {i === 1 ? '6' : i === 2 ? '2' : ''}
                  </div>
                )}
                {stat.active && (
                   <div className="w-4 h-4 rounded bg-white/20 flex items-center justify-center text-[8px] font-semibold text-white">
                    5
                  </div>
                )}
                <span className={cn("text-[11px] font-semibold", stat.active ? "text-white/70" : "text-gray-400")}>{stat.change}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-12 gap-4">
        {/* Project Analytics */}
        <div className="col-span-12 lg:col-span-6 bg-white dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 rounded-[1.5rem] p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-base font-semibold dark:text-white">Project Analytics</h3>
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analyticsData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="#f1f5f9" strokeDasharray="0" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#94a3b8', fontWeight: 600 }}
                  dy={10}
                />
                <YAxis hide />
                <Tooltip cursor={{ fill: 'transparent' }} />
                <Bar 
                  dataKey="value" 
                  radius={[12, 12, 12, 12]} 
                  barSize={36}
                >
                  {analyticsData.map((entry, index) => {
                    let fill = '#10b981'
                    if (entry.type === 'striped') fill = '#e2e8f0'
                    if (entry.type === 'dark') fill = '#064e3b'
                    if (entry.type === 'light') fill = '#6ee7b7'
                    return <Cell key={`cell-${index}`} fill={fill} />
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Reminders */}
        <div className="col-span-12 lg:col-span-3 bg-white dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 rounded-[1.5rem] p-6 shadow-sm flex flex-col">
          <h3 className="text-base font-semibold dark:text-white mb-4">Reminders</h3>
          <div className="space-y-3 mb-6">
            <h4 className="text-lg font-semibold dark:text-white leading-tight">Meeting with Arc Company</h4>
            <p className="text-gray-400 text-sm">Time: 02:00 pm - 04:00 pm</p>
          </div>
          <button className="mt-auto w-full bg-[#064e3b] text-white py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 hover:bg-emerald-900 transition-colors shadow-lg shadow-emerald-900/10">
            <Video className="w-5 h-5 fill-white/20" />
            Start Meeting
          </button>
        </div>

        {/* Project List */}
        <div className="col-span-12 lg:col-span-3 bg-white dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 rounded-[1.5rem] p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-base font-semibold dark:text-white">Project</h3>
            <button className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-gray-200 dark:border-gray-700 text-[11px] font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition-all">
              <Plus className="w-3 h-3" />
              New
            </button>
          </div>
          <div className="space-y-4">
            {projectsList.map((project, i) => (
              <div key={i} className="flex items-center gap-3 group cursor-pointer">
                <div className="w-8 h-8 rounded-lg bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-base group-hover:scale-110 transition-transform">
                  {project.icon}
                </div>
                <div className="flex-1">
                  <h4 className="text-[13px] font-semibold dark:text-white leading-none mb-0.5">{project.name}</h4>
                  <p className="text-[10px] text-gray-400">Due date: {project.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team Collaboration */}
        <div className="col-span-12 lg:col-span-6 bg-white dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 rounded-[1.5rem] p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-base font-semibold dark:text-white">Team Collaboration</h3>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-200 dark:border-gray-700 text-[11px] font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition-all">
              <Plus className="w-3.5 h-3.5" />
              Add Member
            </button>
          </div>
          <div className="space-y-2">
            {teamMembers.map((member, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-all group">
                <div className="flex items-center gap-3">
                  <img src={member.avatar} alt="" className="w-9 h-9 rounded-full border-2 border-white dark:border-gray-700 shadow-sm" />
                  <div>
                    <h4 className="text-sm font-semibold dark:text-white">{member.name}</h4>
                    <p className="text-[11px] text-gray-500">Working on <span className="font-semibold text-gray-700 dark:text-gray-300">{member.role.split('on ')[1]}</span></p>
                  </div>
                </div>
                <div className={cn(
                  "px-2 py-0.5 rounded text-[8px] font-semibold uppercase tracking-wider border",
                  member.status === 'Completed' ? "bg-green-50 text-green-600 border-green-100" :
                  member.status === 'In Progress' ? "bg-orange-50 text-orange-600 border-orange-100" :
                  "bg-rose-50 text-rose-600 border-rose-100"
                )}>
                  {member.status}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Project Progress */}
        <div className="col-span-12 lg:col-span-3 bg-white dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 rounded-[1.5rem] p-6 shadow-sm flex flex-col">
          <h3 className="text-base font-semibold dark:text-white mb-3">Project Progress</h3>
          <div className="flex-1 flex flex-col items-center justify-center relative min-h-[140px]">
            <div className="w-full h-32">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={progressData}
                    cx="50%"
                    cy="85%"
                    startAngle={180}
                    endAngle={0}
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={0}
                    dataKey="value"
                    stroke="none"
                  >
                    {progressData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="absolute top-[60%] flex flex-col items-center">
              <span className="text-3xl font-semibold dark:text-white">41%</span>
              <span className="text-[10px] text-gray-400 mt-0.5">Project Ended</span>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3 mt-2">
            {progressData.map((item, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-[9px] font-semibold text-gray-500">{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Time Tracker */}
        <div className="col-span-12 lg:col-span-3 bg-[#064e3b] dark:bg-emerald-950 rounded-[1.5rem] p-6 text-white relative overflow-hidden group shadow-lg">
          {/* Wave Background Overlay */}
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0,50 Q25,30 50,50 T100,50 V100 H0 Z" fill="white" />
              <path d="M0,60 Q25,40 50,60 T100,60 V100 H0 Z" fill="white" opacity="0.5" />
              <path d="M0,70 Q25,50 50,70 T100,70 V100 H0 Z" fill="white" opacity="0.3" />
            </svg>
          </div>
          
          <div className="relative z-10 flex flex-col h-full">
            <h3 className="font-semibold text-white/60 text-sm mb-6">Time Tracker</h3>
            <div className="flex flex-col items-center justify-center flex-1 space-y-6">
              <div className="text-4xl font-semibold tracking-tighter tabular-nums">01:24:08</div>
              <div className="flex items-center gap-3">
                <button className="w-11 h-11 rounded-full bg-white flex items-center justify-center hover:bg-gray-100 transition-colors shadow-lg">
                  <Pause className="w-5 h-5 fill-emerald-900 text-emerald-900" />
                </button>
                <button className="w-11 h-11 rounded-full bg-rose-500 flex items-center justify-center hover:bg-rose-400 transition-colors shadow-lg">
                  <Square className="w-5 h-5 fill-white text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
