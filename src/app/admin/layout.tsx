"use client"

import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  LayoutDashboard, 
  Cpu, 
  CreditCard, 
  Users, 
  BarChart3, 
  Briefcase, 
  Settings,
  HelpCircle,
  LogOut,
  Search,
  Mail,
  Bell,
  Plus,
  Download,
  Sparkles,
  User,
  MessageSquare,
  UserPlus,
  Heart,
  ChevronRight,
  Shield,
  Star,
  Menu,
  X
} from 'lucide-react'

const sidebarItems = [
  { name: 'Dashboard', icon: LayoutDashboard, href: '/admin/dashboard' },
  { name: 'AI Assistant', icon: Sparkles, href: '/admin/ai' },
  { name: 'Models', icon: Cpu, href: '/admin/models' },
  { name: 'Payments', icon: CreditCard, href: '/admin/payments' },
  { name: 'Users', icon: Users, href: '/admin/users' },
  { name: 'Analytics', icon: BarChart3, href: '/admin/analytics' },
  { name: 'Projects', icon: Briefcase, href: '/admin/projects' },
]

const generalItems = [
  { name: 'Settings', icon: Settings, href: '/admin/settings' },
  { name: 'Help', icon: HelpCircle, href: '/admin/help' },
  { name: 'Logout', icon: LogOut, href: '/' },
]

const notifications = [
  { 
    id: 1, 
    title: 'System Update', 
    description: 'Kernel v2.4 successfully deployed to production.', 
    time: '2 mins ago', 
    icon: Cpu, 
    color: 'text-blue-500', 
    bg: 'bg-blue-50 dark:bg-blue-500/10' 
  },
  { 
    id: 2, 
    title: 'New Subscription', 
    description: 'Enterprise plan activated for Acme Corp.', 
    time: '1 hour ago', 
    icon: Star, 
    color: 'text-amber-500', 
    bg: 'bg-amber-50 dark:bg-amber-500/10' 
  },
  { 
    id: 3, 
    title: 'Security Alert', 
    description: 'New login detected from IP 192.168.1.1', 
    time: '5 hours ago', 
    icon: Shield, 
    color: 'text-red-500', 
    bg: 'bg-red-50 dark:bg-red-500/10' 
  },
]

import { ThemeToggle } from '@/components/theme-toggle'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  
  const notificationsRef = useRef<HTMLDivElement>(null)
  const profileRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false)
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Close sidebar on path change (for mobile)
  useEffect(() => {
    setIsSidebarOpen(false)
  }, [pathname])

  return (
    <div className="h-screen bg-white dark:bg-[#030712] font-sans overflow-hidden transition-colors duration-300">
      <div className="flex h-full relative">
        {/* Mobile Sidebar Overlay */}
        <AnimatePresence>
          {isSidebarOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
            />
          )}
        </AnimatePresence>

        {/* Sidebar */}
        <aside className={cn(
          "fixed inset-y-0 left-0 w-64 border-r border-gray-100 dark:border-gray-800 flex flex-col p-8 z-50 bg-white dark:bg-[#030712] transition-transform duration-300 lg:relative lg:translate-x-0",
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}>
          <div className="flex items-center justify-between mb-10 px-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#10b981] rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 border-2 border-white rounded-full flex items-center justify-center">
                  <div className="w-1 h-1 bg-white rounded-full" />
                </div>
              </div>
              <span className="text-xl font-bold tracking-tight dark:text-white">Orchids</span>
            </div>
            <button 
              onClick={() => setIsSidebarOpen(false)}
              className="p-2 lg:hidden text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-900 rounded-xl transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-8 flex-1 overflow-y-auto no-scrollbar">
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4 px-4">Menu</p>
              <nav className="space-y-1">
                {sidebarItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                      pathname === item.href 
                        ? "bg-[#10b981] text-white shadow-lg shadow-[#10b981]/20" 
                        : "text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-900 hover:text-[#10b981] dark:hover:text-[#10b981]"
                    )}
                  >
                    <item.icon className={cn("w-5 h-5", pathname === item.href ? "text-white" : "group-hover:text-[#10b981]")} />
                    <span className="font-medium">{item.name}</span>
                  </Link>
                ))}
              </nav>
            </div>

            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4 px-4">General</p>
              <nav className="space-y-1">
                {generalItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-900 hover:text-[#10b981] dark:hover:text-[#10b981]"
                    )}
                  >
                    <item.icon className="w-5 h-5 group-hover:text-[#10b981]" />
                    <span className="font-medium">{item.name}</span>
                  </Link>
                ))}
              </nav>
            </div>
          </div>

          {/* Upgrade Card */}
          <div className="mt-auto pt-8">
            <div className="bg-gradient-to-br from-gray-900 to-black dark:from-[#111827] dark:to-black rounded-2xl p-4 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#10b981]/10 rounded-full -mr-8 -mt-8 blur-2xl group-hover:bg-[#10b981]/20 transition-colors" />
              <div className="relative z-10">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center mb-3">
                  <Download className="w-4 h-4 text-white" />
                </div>
                <h4 className="text-white text-sm font-bold mb-1">Download our App</h4>
                <p className="text-white/40 text-[10px] mb-3">Get early access and stay updated.</p>
                <button className="w-full bg-[#10b981] text-white text-[11px] font-bold py-2 rounded-lg hover:bg-[#0ea876] transition-colors">
                  Download
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 bg-white dark:bg-[#030712]">
          {/* Top Bar */}
          <header className="h-20 lg:h-24 flex items-center justify-between px-4 lg:px-10 shrink-0 border-b border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-4 flex-1">
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="p-2.5 lg:hidden text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl transition-colors"
              >
                <Menu className="w-5 h-5" />
              </button>

              <div className="relative max-w-md w-full hidden sm:block">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search task..." 
                  className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-xl py-2.5 lg:py-3 pl-12 pr-4 text-sm focus:ring-2 focus:ring-[#10b981]/20 transition-all outline-none dark:text-white"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1 border border-gray-200 dark:border-gray-800 rounded px-1.5 py-0.5">
                  <span className="text-[10px] text-gray-400 font-medium">⌘</span>
                  <span className="text-[10px] text-gray-400 font-medium">F</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 lg:gap-6">
              <div className="flex items-center gap-2 lg:gap-3">
                <ThemeToggle />
                
                {/* Notifications Dropdown */}
                <div className="relative" ref={notificationsRef}>
                  <button 
                    onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                    className={cn(
                      "p-2 lg:p-2.5 rounded-xl border transition-all relative",
                      isNotificationsOpen 
                        ? "bg-gray-50 dark:bg-gray-900 border-[#10b981] text-[#10b981]" 
                        : "border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900 text-gray-500"
                    )}
                  >
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-2 lg:top-2.5 right-2 lg:right-2.5 w-2 h-2 bg-[#10b981] rounded-full border-2 border-white dark:border-gray-900" />
                  </button>

                  <AnimatePresence>
                    {isNotificationsOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute right-0 mt-4 w-[calc(100vw-2rem)] sm:w-96 bg-white dark:bg-[#0b0f1a] border border-gray-100 dark:border-gray-800 rounded-3xl shadow-2xl z-[100] overflow-hidden"
                      >
                        <div className="p-6 border-b border-gray-50 dark:border-gray-800 flex items-center justify-between">
                          <h3 className="font-bold dark:text-white">Notifications</h3>
                          <span className="text-[10px] font-bold text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded-md">3 NEW</span>
                        </div>
                        <div className="max-h-[400px] overflow-y-auto p-2 no-scrollbar">
                          {notifications.map((notif) => (
                            <div key={notif.id} className="p-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group cursor-pointer">
                              <div className="flex gap-4">
                                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0", notif.bg)}>
                                  <notif.icon className={cn("w-5 h-5", notif.color)} />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center justify-between mb-1">
                                    <h4 className="text-sm font-bold dark:text-white truncate">{notif.title}</h4>
                                    <span className="text-[10px] text-gray-400 font-medium">{notif.time}</span>
                                  </div>
                                  <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed">{notif.description}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="p-4 bg-gray-50/50 dark:bg-gray-900/50 border-t border-gray-50 dark:border-gray-800">
                          <button className="w-full py-2.5 text-xs font-bold text-gray-500 dark:text-gray-400 hover:text-[#10b981] transition-colors">
                            Mark all as read
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            
              <div className="h-10 w-[1px] bg-gray-100 dark:bg-gray-800 hidden sm:block" />

              {/* Profile Dropdown */}
              <div className="relative" ref={profileRef}>
                <button 
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className={cn(
                    "flex items-center gap-3 p-1 lg:p-1.5 lg:pr-3 rounded-2xl transition-all",
                    isProfileOpen ? "bg-gray-50 dark:bg-gray-900 ring-1 ring-[#10b981]/20" : "hover:bg-gray-50 dark:hover:bg-gray-900"
                  )}
                >
                  <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-900/30 overflow-hidden border border-gray-100 dark:border-gray-800 shrink-0">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Michael" alt="Avatar" className="w-full h-full object-cover" />
                  </div>
                  <div className="text-left hidden sm:block">
                    <p className="text-sm font-bold dark:text-white">Totok Michael</p>
                    <p className="text-[10px] text-gray-400">Administrator</p>
                  </div>
                </button>

                <AnimatePresence>
                  {isProfileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-4 w-72 bg-white dark:bg-[#0b0f1a] border border-gray-100 dark:border-gray-800 rounded-3xl shadow-2xl z-[100] overflow-hidden"
                    >
                      <div className="p-6 bg-gray-50/50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-800">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-orange-100 dark:bg-orange-900/30 overflow-hidden border border-gray-100 dark:border-gray-800">
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Michael" alt="Avatar" className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <h4 className="text-sm font-bold dark:text-white">Totok Michael</h4>
                            <p className="text-xs text-gray-400 truncate w-32">tmichael20@gmail.com</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-2">
                        {[
                          { label: 'View Profile', icon: User, href: '/admin/profile' },
                          { label: 'System Settings', icon: Settings, href: '/admin/settings' },
                          { label: 'Pricing Plans', icon: CreditCard, href: '/admin/payments' },
                        ].map((item, i) => (
                          <Link 
                            key={i} 
                            href={item.href}
                            onClick={() => setIsProfileOpen(false)}
                            className="flex items-center justify-between p-3.5 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-all group"
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center group-hover:bg-white dark:group-hover:bg-gray-700 transition-colors">
                                <item.icon className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                              </div>
                              <span className="text-sm font-bold text-gray-600 dark:text-gray-300 group-hover:text-[#10b981]">{item.label}</span>
                            </div>
                            <ChevronRight className="w-4 h-4 text-gray-300 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                          </Link>
                        ))}
                      </div>

                      <div className="p-2 border-t border-gray-50 dark:border-gray-800">
                        <Link 
                          href="/" 
                          className="flex items-center gap-3 p-3.5 rounded-2xl hover:bg-red-50 dark:hover:bg-red-500/10 text-gray-500 hover:text-red-500 transition-all group"
                        >
                          <div className="w-8 h-8 rounded-lg bg-gray-50 dark:bg-gray-800 flex items-center justify-center group-hover:bg-white dark:group-hover:bg-gray-700 transition-colors">
                            <LogOut className="w-4 h-4" />
                          </div>
                          <span className="text-sm font-bold">Sign Out</span>
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </header>

          {/* Page Content */}
          <main className="flex-1 overflow-y-auto px-4 lg:px-6 pb-6 pt-6 no-scrollbar bg-gray-50/30 dark:bg-[#030712]">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}
