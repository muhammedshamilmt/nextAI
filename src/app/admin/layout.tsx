"use client"

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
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
  Download
} from 'lucide-react'
import { cn } from '@/lib/utils'

const sidebarItems = [
  { name: 'Dashboard', icon: LayoutDashboard, href: '/admin/dashboard' },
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

import { ThemeToggle } from '@/components/theme-toggle'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  return (
    <div className="h-screen bg-white dark:bg-[#030712] font-sans overflow-hidden transition-colors duration-300">
      <div className="flex h-full">
        {/* Sidebar */}
        <aside className="w-64 border-r border-gray-100 dark:border-gray-800 flex flex-col p-8 shrink-0 bg-white dark:bg-[#030712]">
          <div className="flex items-center gap-2 mb-10 px-2">
            <div className="w-8 h-8 bg-[#10b981] rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 border-2 border-white rounded-full flex items-center justify-center">
                <div className="w-1 h-1 bg-white rounded-full" />
              </div>
            </div>
            <span className="text-xl font-bold tracking-tight dark:text-white">Orchids</span>
          </div>

          <div className="space-y-8 flex-1">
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
          <header className="h-24 flex items-center justify-between px-10 shrink-0 border-b border-gray-100 dark:border-gray-800">
            <div className="relative max-w-md w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search task..." 
                className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-xl py-3 pl-12 pr-4 text-sm focus:ring-2 focus:ring-[#10b981]/20 transition-all outline-none dark:text-white"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1 border border-gray-200 dark:border-gray-800 rounded px-1.5 py-0.5">
                <span className="text-[10px] text-gray-400 font-medium">⌘</span>
                <span className="text-[10px] text-gray-400 font-medium">F</span>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <ThemeToggle />
                <button className="p-2.5 rounded-xl border border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
                  <Mail className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                </button>
                <button className="p-2.5 rounded-xl border border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors relative">
                  <Bell className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                  <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-[#10b981] rounded-full border-2 border-white dark:border-gray-900" />
                </button>
              </div>
              
              <div className="h-10 w-[1px] bg-gray-100 dark:bg-gray-800" />

              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-sm font-bold dark:text-white">Totok Michael</p>
                  <p className="text-[10px] text-gray-400">tmichael20@gmail.com</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-900/30 overflow-hidden border border-gray-100 dark:border-gray-800">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Michael" alt="Avatar" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </header>

          {/* Page Content */}
          <main className="flex-1 overflow-y-auto px-10 pb-10 pt-10 custom-scrollbar bg-gray-50/30 dark:bg-[#030712]">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}
