"use client"

import React, { useState } from 'react'
import { 
  Sparkles, 
  Search, 
  Send, 
  Mic, 
  Paperclip, 
  ChevronDown, 
  Plus, 
  UserPlus, 
  BookOpen, 
  FileText, 
  Mail, 
  Code,
  MessageSquare,
  History,
  Bot,
  Settings,
  MoreHorizontal
} from 'lucide-react'
import { cn } from '@/lib/utils'

const suggestedTasks = [
  { title: 'Write a to-do list for a personal project', icon: UserPlus, color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-500/10' },
  { title: 'Generate an email to reply to a job offer', icon: Mail, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-500/10' },
  { title: 'Summarize this article in one paragraph', icon: Search, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-500/10' },
  { title: 'How does AI work in a technical capacity', icon: Code, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-500/10' },
]

export default function AIAssistantPage() {
  const [message, setMessage] = useState('')
  const [isRecording, setIsRecording] = useState(false)

  return (
    <div className="flex flex-col h-full max-w-5xl mx-auto animate-in fade-in duration-700">
      {/* Top Header Controls */}
      <div className="flex items-center justify-between mb-12">
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl text-sm font-semibold dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-all shadow-sm">
            <Sparkles className="w-4 h-4 text-purple-500" />
            ChatGPT 4o
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl transition-all">
            <UserPlus className="w-4 h-4" />
            Invite
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-black dark:bg-white text-white dark:text-black rounded-xl text-sm font-bold hover:opacity-90 transition-all shadow-lg">
            <Plus className="w-4 h-4" />
            New Thread
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col items-center justify-center -mt-12 space-y-12">
        {/* Glowing Orb Animation */}
        <div className="relative">
          <div className="w-24 h-24 bg-gradient-to-tr from-purple-500 via-fuchsia-500 to-indigo-500 rounded-full blur-2xl opacity-20 animate-pulse absolute inset-0" />
          <div className="relative w-24 h-24 rounded-full overflow-hidden shadow-2xl ring-4 ring-white dark:ring-gray-900">
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-600 via-fuchsia-500 to-indigo-400 animate-spin-slow" />
            <div className="absolute inset-2 bg-white/20 backdrop-blur-md rounded-full border border-white/30" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-white animate-pulse" />
            </div>
          </div>
        </div>

        {/* Greeting Text */}
        <div className="text-center space-y-2">
          <h2 className="text-4xl font-normal dark:text-white tracking-tight">
            Good Afternoon, <span className="font-bold">Jason</span>
          </h2>
          <p className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-purple-600 to-gray-900 dark:from-white dark:via-purple-400 dark:to-white">
            What's on <span className="text-purple-600 dark:text-purple-400">your mind?</span>
          </p>
        </div>

        {/* Input Card */}
        <div className="w-full max-w-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[2rem] p-4 shadow-xl shadow-purple-500/5 focus-within:ring-2 focus-within:ring-purple-500/20 transition-all">
          <div className="flex flex-col gap-4">
            <div className="px-4 pt-2">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask AI a question or make a request..."
                className="w-full bg-transparent border-none focus:ring-0 resize-none text-lg placeholder:text-gray-400 dark:text-white"
                rows={2}
              />
            </div>
            <div className="flex items-center justify-between px-2 pb-2">
              <div className="flex items-center gap-1">
                <button className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl transition-all">
                  <Paperclip className="w-4 h-4" />
                  Attach
                </button>
                <button className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl transition-all">
                  Writing Styles
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 dark:bg-gray-800 rounded-xl">
                   <div className="w-8 h-4 bg-purple-600 rounded-full relative">
                      <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full shadow-sm" />
                   </div>
                   <span className="text-xs font-bold text-gray-500">Citation</span>
                </div>
                <button 
                  onClick={() => setIsRecording(!isRecording)}
                  className={cn(
                    "p-3 rounded-full transition-all duration-300",
                    isRecording 
                      ? "bg-red-500 text-white animate-pulse shadow-lg shadow-red-500/20" 
                      : "bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
                  )}
                >
                  <Mic className="w-5 h-5" />
                </button>
                <button className="p-3 bg-black dark:bg-white text-white dark:text-black rounded-full hover:opacity-90 transition-all shadow-lg active:scale-95">
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Suggested Tasks */}
        <div className="w-full">
           <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-6 text-center">Get started with an example below</p>
           <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {suggestedTasks.map((task, i) => (
                <button key={i} className="group bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-6 text-left hover:border-purple-500/30 hover:shadow-lg hover:shadow-purple-500/5 transition-all flex flex-col justify-between min-h-[160px]">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-300 leading-relaxed group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                    {task.title}
                  </p>
                  <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center transition-all group-hover:scale-110", task.bg)}>
                    <task.icon className={cn("w-5 h-5", task.color)} />
                  </div>
                </button>
              ))}
           </div>
        </div>
      </div>
    </div>
  )
}
