"use client"

import React, { useState } from 'react'
import { 
  Plus, 
  Search, 
  MoreVertical, 
  Settings2, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Bot
} from 'lucide-react'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

const models = [
  {
    id: 'gpt-4o',
    name: 'GPT-4o',
    provider: 'OpenAI',
    status: 'Active',
    logo: '🤖',
    apiRequests: '1.2M',
    latency: '340ms',
    color: 'bg-emerald-500'
  },
  {
    id: 'claude-3-5-sonnet',
    name: 'Claude 3.5 Sonnet',
    provider: 'Anthropic',
    status: 'Active',
    logo: '🎨',
    apiRequests: '850k',
    latency: '420ms',
    color: 'bg-orange-500'
  },
  {
    id: 'gemini-1-5-pro',
    name: 'Gemini 1.5 Pro',
    provider: 'Google',
    status: 'Active',
    logo: '💎',
    apiRequests: '420k',
    latency: '510ms',
    color: 'bg-blue-500'
  }
]

export default function ModelsPage() {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold mb-2 dark:text-white">AI Models</h1>
          <p className="text-gray-500 text-sm">Manage and monitor your deployed AI models.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-emerald-500 transition-colors" />
            <input 
              type="text" 
              placeholder="Search models..."
              className="pl-10 pr-4 py-2.5 bg-white dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 w-64 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <Dialog>
            <DialogTrigger asChild>
              <button className="bg-[#10b981] text-white px-6 py-2.5 rounded-xl font-semibold text-sm shadow-lg shadow-[#10b981]/20 hover:bg-[#0ea876] transition-all flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Add Model
              </button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] bg-white dark:bg-[#0f172a] border-gray-100 dark:border-gray-800 rounded-[2rem]">
              <DialogHeader>
                <DialogTitle className="text-2xl font-normal dark:text-white">Add New AI Model</DialogTitle>
                <DialogDescription className="text-gray-500">
                  Configure a new AI model to use in your application.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-6 py-4">
                <div className="space-y-2">
                  <Label htmlFor="logo" className="text-sm font-semibold text-gray-700 dark:text-gray-300">Logo (Emoji or URL)</Label>
                  <Input id="logo" placeholder="🤖" className="rounded-xl border-gray-100 dark:border-gray-800" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-semibold text-gray-700 dark:text-gray-300">Model Name</Label>
                  <Input id="name" placeholder="GPT-4o" className="rounded-xl border-gray-100 dark:border-gray-800" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="apiKey" className="text-sm font-semibold text-gray-700 dark:text-gray-300">API Key</Label>
                  <div className="relative">
                    <Input id="apiKey" type="password" placeholder="sk-..." className="rounded-xl border-gray-100 dark:border-gray-800 pr-10" />
                    <ShieldCheck className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button className="w-full bg-[#10b981] hover:bg-[#0ea876] text-white rounded-xl py-6 font-semibold shadow-lg shadow-emerald-500/10">
                  Create Model
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {models.map((model) => (
          <Link 
            key={model.id}
            href={`/admin/models/${model.id}`}
            className="group bg-white dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 rounded-[2rem] p-8 transition-all hover:shadow-xl hover:shadow-gray-200/50 dark:hover:shadow-none hover:-translate-y-1"
          >
            <div className="flex items-start justify-between mb-8">
              <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-lg", model.color + "/10")}>
                {model.logo}
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {model.status}
              </div>
            </div>

            <div className="space-y-1 mb-8">
              <h3 className="text-xl font-normal dark:text-white group-hover:text-[#10b981] transition-colors">{model.name}</h3>
              <p className="text-gray-400 text-sm">{model.provider}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 py-4 border-y border-gray-50 dark:border-gray-800/50 mb-8">
              <div>
                <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-1">Requests</p>
                <p className="text-lg font-semibold dark:text-white flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-amber-500" />
                  {model.apiRequests}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-1">Avg Latency</p>
                <p className="text-lg font-semibold dark:text-white">{model.latency}</p>
              </div>
            </div>

            <div className="flex items-center justify-between group/btn">
              <span className="text-sm font-semibold text-gray-600 dark:text-gray-400 group-hover/btn:text-[#10b981] transition-colors flex items-center gap-2">
                View Details
                <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
              </span>
              <div className="p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                <Settings2 className="w-4 h-4 text-gray-400" />
              </div>
            </div>
          </Link>
        ))}

        {/* Empty State / Add New Placeholder */}
        <Dialog>
          <DialogTrigger asChild>
            <button className="bg-gray-50/50 dark:bg-[#0f172a]/50 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-[2rem] p-8 flex flex-col items-center justify-center text-center space-y-4 hover:border-emerald-500 transition-all group">
              <div className="w-14 h-14 bg-white dark:bg-gray-800 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                <Plus className="w-6 h-6 text-gray-400 group-hover:text-emerald-500" />
              </div>
              <div>
                <h3 className="text-lg font-normal dark:text-white">Add New Model</h3>
                <p className="text-gray-400 text-xs max-w-[160px] mx-auto">Connect another AI provider to your ecosystem.</p>
              </div>
            </button>
          </DialogTrigger>
        </Dialog>
      </div>
    </div>
  )
}
