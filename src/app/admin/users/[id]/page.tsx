"use client"

import React, { use } from 'react'
import { 
  ArrowLeft, 
  Mail, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Crown, 
  CreditCard, 
  FileText, 
  LayoutGrid,
  History,
  TrendingUp,
  MoreVertical,
  Plus,
  Minus
} from 'lucide-react'
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { motion } from "framer-motion"

// Custom World Map Component mimicking the reference image
const WorldMap = () => {
  return (
    <div className="relative w-full aspect-[4/3] bg-[#fdfbf7] dark:bg-[#0f172a] rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-800">
      <div className="absolute top-6 left-6 z-10">
        <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">Map Session</h3>
      </div>
      
      {/* Zoom Controls */}
      <div className="absolute top-6 right-6 flex flex-col gap-2 z-10">
        <button className="w-10 h-10 bg-white dark:bg-gray-800 rounded-full shadow-lg flex items-center justify-center text-gray-400 hover:text-gray-600 border border-gray-100 dark:border-gray-700">
          <Plus className="h-5 w-5" />
        </button>
        <button className="w-10 h-10 bg-white dark:bg-gray-800 rounded-full shadow-lg flex items-center justify-center text-gray-400 hover:text-gray-600 border border-gray-100 dark:border-gray-700">
          <Minus className="h-5 w-5" />
        </button>
      </div>

      {/* Simplified SVG Map with pins */}
      <svg viewBox="0 0 800 500" className="w-full h-full opacity-60 dark:opacity-40">
        {/* Simplified continents as paths */}
        <path d="M150,150 L250,150 L280,250 L220,300 L120,280 Z" fill="#94a3b8" /> {/* North America */}
        <path d="M180,320 L240,320 L260,450 L180,450 Z" fill="#94a3b8" /> {/* South America */}
        <path d="M400,120 L500,120 L520,220 L420,220 Z" fill="#94a3b8" /> {/* Europe */}
        <path d="M420,240 L500,240 L520,400 L420,400 Z" fill="#94a3b8" /> {/* Africa */}
        <path d="M520,120 L750,150 L750,350 L520,350 Z" fill="#94a3b8" /> {/* Asia */}
        
        {/* Activity Pins/Badges as seen in image */}
        <g transform="translate(180, 220)">
           <path d="M-40,-40 L40,-40 L40,40 L-40,40 Z" fill="#475569" className="dark:fill-slate-700" />
           <circle cx="0" cy="0" r="14" fill="#fbbf24" />
           <text x="0" y="5" textAnchor="middle" fontSize="12" fontWeight="bold" fill="white">1</text>
        </g>
        <g transform="translate(160, 280)">
           <path d="M-40,-20 L40,-20 L50,40 L-50,40 Z" fill="#334155" className="dark:fill-slate-800" />
           <circle cx="0" cy="10" r="14" fill="#fbbf24" />
           <text x="0" y="15" textAnchor="middle" fontSize="12" fontWeight="bold" fill="white">6</text>
        </g>
        <g transform="translate(480, 220)">
           <path d="M-10,-10 L30,-10 L30,30 L-10,30 Z" fill="#fbbf24" opacity="0.4" />
        </g>
        <g transform="translate(280, 380)">
           <path d="M-40,-30 L40,-30 L50,30 L-50,30 Z" fill="#64748b" className="dark:fill-slate-600" />
           <circle cx="0" cy="0" r="14" fill="#fbbf24" />
           <text x="0" y="5" textAnchor="middle" fontSize="12" fontWeight="bold" fill="white">4</text>
        </g>
      </svg>
      
      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05]" 
           style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
    </div>
  )
}

const ProjectCard = ({ title, category, status }: { title: string, category: string, status: string }) => (
  <div className="bg-gray-50 dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 rounded-2xl p-4 hover:border-[#10b981] transition-all group">
    <div className="flex justify-between items-start mb-4">
      <div className="w-10 h-10 rounded-xl bg-white dark:bg-gray-800 flex items-center justify-center shadow-sm border border-gray-100 dark:border-gray-700 group-hover:scale-110 transition-transform">
        <LayoutGrid className="h-5 w-5 text-[#10b981]" />
      </div>
      <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
        status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-gray-100 text-gray-500'
      }`}>
        {status}
      </span>
    </div>
    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">{title}</h4>
    <p className="text-xs text-gray-400">{category}</p>
  </div>
)

export default function UserDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)

  return (
    <div className="p-6 space-y-8 animate-in fade-in duration-700 max-w-[1600px] mx-auto">
      {/* Navigation */}
      <Link href="/admin/users" className="inline-flex items-center text-sm text-gray-500 hover:text-[#10b981] transition-colors group">
        <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
        Back to Users
      </Link>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Sidebar / Profile Info */}
        <div className="xl:col-span-4 space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-[#1e293b] border border-gray-100 dark:border-gray-800 rounded-[2rem] p-8 shadow-sm text-center relative overflow-hidden"
          >
            {/* Background Accent */}
            <div className="absolute top-0 left-0 w-full h-24 bg-emerald-50 dark:bg-emerald-500/5 -z-10" />
            
            <Avatar className="h-24 w-24 border-4 border-white dark:border-[#1e293b] mx-auto shadow-xl mb-4">
              <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${id}`} />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            
            <h2 className="text-2xl font-bold dark:text-white mb-1">Sarah Jenkins</h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">Product Designer at CreativeCo</p>
            
            <div className="flex justify-center mb-6">
               <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400 text-xs font-bold uppercase tracking-wider gap-2 border border-amber-100 dark:border-amber-500/20 shadow-sm">
                  <Crown className="h-4 w-4 fill-amber-500" /> Premium Client
               </span>
            </div>

            <div className="grid grid-cols-2 gap-4 py-6 border-y border-gray-50 dark:border-gray-800">
              <div className="text-center">
                <p className="text-2xl font-bold dark:text-white">24</p>
                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Projects</p>
              </div>
              <div className="text-center border-l border-gray-50 dark:border-gray-800">
                <p className="text-2xl font-bold dark:text-white">$12.5k</p>
                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Spent</p>
              </div>
            </div>

            <div className="mt-6 space-y-3 text-left">
              <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
                <div className="w-8 h-8 rounded-lg bg-gray-50 dark:bg-[#0f172a] flex items-center justify-center">
                  <Mail className="h-4 w-4 text-gray-400" />
                </div>
                <span>sarah.j@example.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
                <div className="w-8 h-8 rounded-lg bg-gray-50 dark:bg-[#0f172a] flex items-center justify-center">
                  <MapPin className="h-4 w-4 text-gray-400" />
                </div>
                <span>San Francisco, CA</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
                <div className="w-8 h-8 rounded-lg bg-gray-50 dark:bg-[#0f172a] flex items-center justify-center">
                  <Clock className="h-4 w-4 text-gray-400" />
                </div>
                <span>Joined Jan 12, 2024</span>
              </div>
            </div>

            <Button className="w-full mt-8 bg-[#10b981] hover:bg-[#059669] text-white rounded-xl h-11 border-none shadow-sm">
              Send Message
            </Button>
          </motion.div>

          {/* Activity Logs */}
          <div className="bg-white dark:bg-[#1e293b] border border-gray-100 dark:border-gray-800 rounded-[2rem] p-6 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold dark:text-white flex items-center gap-2">
                <History className="h-5 w-5 text-[#10b981]" /> Activity Logs
              </h3>
              <Button variant="ghost" size="sm" className="text-[#10b981] text-xs">View All</Button>
            </div>
            <div className="space-y-6 relative before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gray-50 dark:before:bg-gray-800">
              {[
                { action: 'Logged in from New Device', time: '2 hours ago', icon: '💻' },
                { action: 'Updated Project Settings', time: '5 hours ago', icon: '⚙️' },
                { action: 'Payment Successful', time: '1 day ago', icon: '✅' },
                { action: 'Invited new member', time: '3 days ago', icon: '📩' },
              ].map((log, i) => (
                <div key={i} className="flex gap-4 relative z-10">
                  <div className="w-8 h-8 rounded-full bg-white dark:bg-[#1e293b] border-2 border-emerald-500 flex items-center justify-center text-xs">
                    {log.icon}
                  </div>
                  <div>
                    <p className="text-sm font-medium dark:text-gray-200">{log.action}</p>
                    <p className="text-xs text-gray-400">{log.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="xl:col-span-8 space-y-8">
          {/* Top Row: Map and Stats */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <WorldMap />
            
            <div className="space-y-6">
              <div className="bg-emerald-500 rounded-3xl p-8 text-white relative overflow-hidden shadow-lg shadow-emerald-500/20 group">
                <div className="absolute -right-8 -top-8 w-40 h-40 bg-white/10 rounded-full blur-3xl transition-all group-hover:scale-110" />
                <h3 className="text-white/80 text-sm font-medium mb-1">Subscription Revenue</h3>
                <div className="flex items-end gap-3 mb-4">
                  <h2 className="text-4xl font-bold">$1,250.00</h2>
                  <span className="bg-white/20 px-2 py-1 rounded-lg text-xs font-bold mb-1 flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" /> +12%
                  </span>
                </div>
                <p className="text-white/60 text-xs">Next billing cycle on Feb 12, 2025</p>
                <Button variant="secondary" className="mt-6 w-full bg-white/10 hover:bg-white/20 text-white border-none rounded-xl">
                  Manage Subscription
                </Button>
              </div>

              <div className="bg-white dark:bg-[#1e293b] border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-sm">
                 <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold dark:text-white">Recent Payments</h3>
                    <MoreVertical className="h-4 w-4 text-gray-400" />
                 </div>
                 <div className="space-y-4">
                    {[
                      { id: '#PAY-8821', date: 'Dec 24, 2024', amount: '$450.00', status: 'Completed' },
                      { id: '#PAY-7712', date: 'Nov 24, 2024', amount: '$450.00', status: 'Completed' },
                      { id: '#PAY-6651', date: 'Oct 24, 2024', amount: '$350.00', status: 'Refunded' },
                    ].map((pay, i) => (
                      <div key={i} className="flex items-center justify-between p-3 rounded-2xl bg-gray-50 dark:bg-[#0f172a] hover:bg-emerald-50/50 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-white dark:bg-gray-800 flex items-center justify-center border border-gray-100 dark:border-gray-700">
                            <CreditCard className="h-5 w-5 text-[#10b981]" />
                          </div>
                          <div>
                            <p className="text-sm font-bold dark:text-white">{pay.id}</p>
                            <p className="text-[10px] text-gray-400 uppercase font-medium">{pay.date}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold dark:text-white">{pay.amount}</p>
                          <p className={`text-[10px] font-bold ${pay.status === 'Completed' ? 'text-emerald-500' : 'text-red-400'}`}>{pay.status}</p>
                        </div>
                      </div>
                    ))}
                 </div>
              </div>
            </div>
          </div>

          {/* Projects Grid */}
          <div className="bg-white dark:bg-[#1e293b] border border-gray-100 dark:border-gray-800 rounded-[2rem] p-8 shadow-sm">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="text-xl font-bold dark:text-white">Active Projects</h3>
                <p className="text-gray-400 text-xs mt-1">Currently managing 4 ongoing projects</p>
              </div>
              <Button variant="outline" className="rounded-xl border-gray-100 dark:border-gray-800 h-10 px-4 gap-2">
                <Plus className="h-4 w-4" /> New Project
              </Button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <ProjectCard title="Fintech App" category="Mobile Development" status="Active" />
              <ProjectCard title="E-commerce UI" category="UX/UI Design" status="Active" />
              <ProjectCard title="SaaS Dashboard" category="Web Development" status="Pending" />
              <ProjectCard title="Brand Identity" category="Graphic Design" status="Active" />
            </div>
          </div>

          {/* User Details Form/Info Grid */}
          <div className="bg-white dark:bg-[#1e293b] border border-gray-100 dark:border-gray-800 rounded-[2rem] p-8 shadow-sm">
            <h3 className="text-xl font-bold dark:text-white mb-8 flex items-center gap-2">
              <FileText className="h-5 w-5 text-[#10b981]" /> Account Specifications
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Full Name</label>
                <div className="p-4 rounded-2xl bg-gray-50 dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 text-sm dark:text-gray-200">
                  Sarah Jenkins
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Email Address</label>
                <div className="p-4 rounded-2xl bg-gray-50 dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 text-sm dark:text-gray-200">
                  sarah.jenkins.creative@gmail.com
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Professional Role</label>
                <div className="p-4 rounded-2xl bg-gray-50 dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 text-sm dark:text-gray-200">
                  Lead Product Designer
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Current Plan</label>
                <div className="p-4 rounded-2xl bg-gray-50 dark:bg-[#0f172a] border border-emerald-500/30 text-sm dark:text-gray-200 flex justify-between items-center">
                  <span>Premium Enterprise</span>
                  <ShieldCheck className="h-4 w-4 text-[#10b981]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
