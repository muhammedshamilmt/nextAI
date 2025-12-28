"use client"

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  Search, 
  BookOpen, 
  Rocket, 
  Coins, 
  MessageSquare,
  ArrowRight,
  Menu,
  X,
  Zap,
  ChevronRight,
  List
} from 'lucide-react'

const sectionsMap: Record<string, { id: string; title: string }[]> = {
  '/docs': [
    { id: 'introduction', title: 'Introduction' },
    { id: 'navigation', title: 'Navigation' }
  ],
  '/docs/quickstart': [
    { id: 'step-1', title: 'Step 1: Start from scratch or import' },
    { id: 'step-2', title: 'Step 2: Chat to make changes' },
    { id: 'step-3', title: 'Step 3: Deploy' },
    { id: 'next-steps', title: 'Next steps' }
  ],
  '/docs/pricing': [
    { id: 'pricing', title: 'Pricing' },
    { id: 'tokens', title: 'What are Tokens?' },
    { id: 'consumption', title: 'Token consumption' }
  ]
}

const sidebarItems = [
  {
    title: 'Community',
    icon: MessageSquare,
    href: '#',
    isExternal: true
  },
  {
    title: 'Introduction',
    icon: BookOpen,
    href: '/docs'
  },
  {
    title: 'Quickstart',
    icon: Rocket,
    href: '/docs/quickstart'
  },
  {
    title: 'Pricing',
    icon: Coins,
    href: '/docs/pricing'
  }
]

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col">
      {/* Header */}
      <header className="h-16 border-b border-white/5 flex items-center justify-between px-6 sticky top-0 bg-[#0a0a0a]/80 backdrop-blur-xl z-50">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-[#10b981] fill-[#10b981]" />
            <span className="text-xl font-bold tracking-tight">orchids</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link 
              href="/docs" 
              className={`text-sm font-medium transition-colors ${pathname.startsWith('/docs') ? 'text-[#10b981] border-b-2 border-[#10b981] h-16 flex items-center' : 'text-white/60 hover:text-white'}`}
            >
              Docs
            </Link>
            <Link 
              href="/features" 
              className="text-sm font-medium text-white/60 hover:text-white"
            >
              Features
            </Link>
          </nav>
        </div>

        <div className="flex-1 max-w-xl mx-8 hidden lg:block">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-[#10b981] transition-colors" />
            <input 
              type="text" 
              placeholder="Search..." 
              className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-[#10b981]/50 transition-all"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
              <span className="text-[10px] text-white/20 bg-white/5 px-1.5 py-0.5 rounded border border-white/10">Ctrl</span>
              <span className="text-[10px] text-white/20 bg-white/5 px-1.5 py-0.5 rounded border border-white/10">K</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <Link href="#" className="hidden sm:block text-sm font-medium text-white/60 hover:text-white">
            Support
          </Link>
          <button className="bg-[#10b981] text-black text-xs font-bold px-4 py-2 rounded-lg hover:bg-[#34d399] transition-all flex items-center gap-2">
            Start a Project
            <ChevronRight className="w-3 h-3" />
          </button>
          <button 
            className="md:hidden p-2 hover:bg-white/5 rounded-lg"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

        <div className="flex flex-1 relative min-h-0">
          {/* Sidebar */}
          <aside className={`
            fixed md:sticky top-16 h-[calc(100vh-64px)] w-64 border-r border-white/5 bg-[#0a0a0a] z-40 transition-transform duration-300 overflow-y-auto
            ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          `}>
            <div className="p-6 space-y-8">
              <div className="space-y-1">
                {sidebarItems.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    className={`
                      flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all group
                      ${pathname === item.href ? 'bg-[#10b981]/10 text-[#10b981]' : 'text-white/60 hover:text-white hover:bg-white/5'}
                    `}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className={`w-4 h-4 ${pathname === item.href ? 'text-[#10b981]' : 'text-white/40 group-hover:text-white/60'}`} />
                      <span>{item.title}</span>
                    </div>
                    {item.isExternal && <ArrowRight className="w-3 h-3 rotate-[-45deg] opacity-40 group-hover:opacity-100" />}
                  </Link>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="flex-1 flex min-w-0">
            {/* Main Content */}
            <main className="flex-1 overflow-y-auto">
              <div className="max-w-3xl mx-auto px-6 py-12 md:px-12 md:py-16">
                {children}
              </div>
            </main>

            {/* Right Sidebar - On this page */}
            <aside className="hidden xl:block w-64 sticky top-16 h-[calc(100vh-64px)] overflow-y-auto p-8 border-l border-white/5">
              <div className="space-y-6">
                <div className="flex items-center gap-2 text-white/40">
                  <List className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">On this page</span>
                </div>
                
                <div className="space-y-4">
                  {sectionsMap[pathname]?.map((section, idx) => (
                    <div 
                      key={section.id}
                      className="group cursor-pointer animate-in fade-in slide-in-from-right-4 duration-500 fill-mode-both"
                      style={{ animationDelay: `${idx * 100}ms` }}
                    >
                      <span className={`
                        text-sm block transition-all
                        ${idx === 0 ? 'text-[#10b981] font-medium' : 'text-white/40 group-hover:text-white/60'}
                      `}>
                        {section.title}
                      </span>
                    </div>
                  ))}
                  {(!sectionsMap[pathname] || sectionsMap[pathname].length === 0) && (
                    <span className="text-sm text-white/20 italic">No sections found</span>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </div>
    </div>
  )
}
