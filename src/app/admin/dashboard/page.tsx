"use client"

import React from 'react'
import { 
  Plus, 
  ArrowUpRight, 
  MoreHorizontal, 
  Play, 
  Clock, 
  Square,
  ChevronRight
} from 'lucide-react'
import { cn } from '@/lib/utils'

const stats = [
  { label: 'Total Projects', value: '24', change: '5 Increased from last month', icon: ArrowUpRight, active: true },
  { label: 'Ended Projects', value: '10', change: '6 Increased from last month', icon: ArrowUpRight, active: false },
  { label: 'Running Projects', value: '12', change: '2 Increased from last month', icon: ArrowUpRight, active: false },
  { label: 'Pending Project', value: '2', change: 'On Discuss', icon: ArrowUpRight, active: false },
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

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
          <p className="text-gray-400 text-sm">Plan, prioritize, and accomplish your tasks with ease.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-[#111827] text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-black transition-all">
            <Plus className="w-4 h-4" />
            Add Project
          </button>
          <button className="px-5 py-2.5 rounded-xl border border-gray-200 font-bold text-sm hover:bg-gray-50 transition-all">
            Import Data
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div 
            key={i} 
            className={cn(
              "p-6 rounded-[2rem] border transition-all duration-300",
              stat.active 
                ? "bg-[#14532d] border-[#14532d] text-white shadow-xl shadow-[#14532d]/20" 
                : "bg-white border-gray-100 hover:border-[#10b981]/30"
            )}
          >
            <div className="flex items-center justify-between mb-4">
              <span className={cn("text-xs font-bold", stat.active ? "text-white/60" : "text-gray-400")}>{stat.label}</span>
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center border",
                stat.active ? "border-white/20 bg-white/10" : "border-gray-200"
              )}>
                <stat.icon className={cn("w-4 h-4", stat.active ? "text-white" : "text-gray-900")} />
              </div>
            </div>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-4xl font-bold tracking-tight">{stat.value}</span>
            </div>
            <div className="flex items-center gap-1">
              {stat.active && <div className="px-1.5 py-0.5 rounded bg-white/10 text-[10px] font-bold">5</div>}
              {!stat.active && stat.value !== '2' && <div className="px-1.5 py-0.5 rounded bg-gray-100 text-[10px] font-bold text-gray-400">6</div>}
              {stat.value === '2' && <div className="px-1.5 py-0.5 rounded bg-gray-100 text-[10px] font-bold text-gray-400">2</div>}
              <span className={cn("text-[10px] font-medium", stat.active ? "text-white/60" : "text-gray-400")}>{stat.change}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts & Lists Section */}
      <div className="grid grid-cols-12 gap-6">
        {/* Project Analytics */}
        <div className="col-span-12 lg:col-span-5 bg-white border border-gray-100 rounded-[2rem] p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold">Project Analytics</h3>
            <button className="text-gray-400 hover:text-gray-900">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>
          <div className="flex items-end justify-between h-48 gap-2">
            {[40, 70, 60, 95, 80, 50, 65].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-3 group">
                <div className="relative w-full flex flex-col justify-end h-full">
                  <div 
                    className={cn(
                      "w-full rounded-full transition-all duration-500",
                      i === 3 ? "bg-[#14532d]" : i === 2 ? "bg-[#10b981]" : "bg-gray-100 group-hover:bg-gray-200"
                    )}
                    style={{ height: `${h}%` }}
                  >
                    {i === 2 && (
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white shadow-lg border border-gray-100 rounded px-2 py-1 text-[10px] font-bold whitespace-nowrap">
                        74%
                        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rotate-45 border-r border-b border-gray-100" />
                      </div>
                    )}
                    {i > 3 && (
                      <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_5px,rgba(0,0,0,0.05)_5px,rgba(0,0,0,0.05)_10px)] rounded-full" />
                    )}
                  </div>
                </div>
                <span className="text-[10px] font-bold text-gray-300">{'SMTWTFS'[i]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Reminders */}
        <div className="col-span-12 lg:col-span-3 bg-white border border-gray-100 rounded-[2rem] p-8 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold">Reminders</h3>
          </div>
          <div className="space-y-4 mb-8">
            <h4 className="text-xl font-bold leading-tight">Meeting with Arc Company</h4>
            <p className="text-xs text-gray-400">Time : 02.00 pm - 04.00 pm</p>
          </div>
          <button className="mt-auto w-full bg-[#14532d] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
            <div className="w-5 h-5 bg-white/20 rounded flex items-center justify-center">
              <Play className="w-2.5 h-2.5 fill-white text-white ml-0.5" />
            </div>
            Start Meeting
          </button>
        </div>

        {/* Project List */}
        <div className="col-span-12 lg:col-span-4 bg-white border border-gray-100 rounded-[2rem] p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold">Project</h3>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-100 text-[11px] font-bold hover:bg-gray-50 transition-colors">
              <Plus className="w-3 h-3" />
              New
            </button>
          </div>
          <div className="space-y-5">
            {projects.map((project, i) => (
              <div key={i} className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className={cn("w-2 h-6 rounded-full", project.color)} />
                  <div>
                    <h4 className="text-sm font-bold group-hover:text-[#10b981] transition-colors">{project.name}</h4>
                    <p className="text-[10px] text-gray-400">Due date: {project.date}</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-gray-900 transition-colors" />
              </div>
            ))}
          </div>
        </div>

        {/* Team Collaboration */}
        <div className="col-span-12 lg:col-span-5 bg-white border border-gray-100 rounded-[2rem] p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold">Team Collaboration</h3>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-100 text-[11px] font-bold hover:bg-gray-50 transition-colors">
              <Plus className="w-3 h-3" />
              Add Member
            </button>
          </div>
          <div className="space-y-6">
            {teamMembers.map((member, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img src={member.avatar} alt="" className="w-10 h-10 rounded-full border-2 border-white shadow-sm" />
                  <div>
                    <h4 className="text-sm font-bold">{member.name}</h4>
                    <p className="text-[10px] text-gray-400">Working on <span className="font-bold text-gray-600">{member.role.split('on ')[1]}</span></p>
                  </div>
                </div>
                <div className={cn(
                  "px-3 py-1 rounded-lg text-[10px] font-bold",
                  member.status === 'Completed' ? "bg-emerald-50 text-emerald-600" :
                  member.status === 'In Progress' ? "bg-orange-50 text-orange-600" :
                  "bg-rose-50 text-rose-600"
                )}>
                  {member.status}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Project Progress */}
        <div className="col-span-12 lg:col-span-4 bg-white border border-gray-100 rounded-[2rem] p-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold">Project Progress</h3>
          </div>
          <div className="relative flex items-center justify-center pt-8 pb-4">
            <svg className="w-48 h-48 -rotate-90">
              <circle
                cx="96"
                cy="96"
                r="80"
                fill="transparent"
                stroke="#f3f4f6"
                strokeWidth="24"
                strokeDasharray="502"
                strokeDashoffset="125"
                strokeLinecap="round"
              />
              <circle
                cx="96"
                cy="96"
                r="80"
                fill="transparent"
                stroke="#14532d"
                strokeWidth="24"
                strokeDasharray="502"
                strokeDashoffset="300"
                strokeLinecap="round"
              />
              <circle
                cx="96"
                cy="96"
                r="80"
                fill="transparent"
                stroke="#10b981"
                strokeWidth="24"
                strokeDasharray="502"
                strokeDashoffset="420"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center pt-4">
              <span className="text-4xl font-bold">41%</span>
              <span className="text-[10px] text-gray-400 font-bold">Project Ended</span>
            </div>
          </div>
          <div className="flex items-center justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-[#10b981]" />
              <span className="text-[10px] font-bold text-gray-400">Completed</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-[#14532d]" />
              <span className="text-[10px] font-bold text-gray-400">In Progress</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-gray-200" />
              <span className="text-[10px] font-bold text-gray-400">Pending</span>
            </div>
          </div>
        </div>

        {/* Time Tracker */}
        <div className="col-span-12 lg:col-span-3 bg-gradient-to-br from-gray-900 to-black rounded-[2rem] p-8 text-white relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#10b981]/10 rounded-full -mr-12 -mt-12 blur-3xl group-hover:bg-[#10b981]/20 transition-all duration-500" />
          <div className="relative z-10 flex flex-col h-full">
            <h3 className="font-bold text-white/60 mb-8">Time Tracker</h3>
            <div className="flex flex-col items-center justify-center flex-1 space-y-8">
              <div className="text-5xl font-bold tracking-tighter">01:24:08</div>
              <div className="flex items-center gap-4">
                <button className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                  <Square className="w-4 h-4 fill-white text-white" />
                </button>
                <button className="w-12 h-12 rounded-full bg-[#ef4444] flex items-center justify-center hover:bg-rose-600 transition-colors shadow-lg shadow-rose-500/30">
                  <Clock className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
