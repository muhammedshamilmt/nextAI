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
  MoreHorizontal,
  X,
  Clock,
  ExternalLink,
  BarChart3,
  CreditCard
} from 'lucide-react'
import { cn } from '@/lib/utils'

const suggestedTasks = [
  { title: 'Write a to-do list for a personal project', icon: UserPlus, color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-500/10' },
  { title: 'Generate an email to reply to a job offer', icon: Mail, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-500/10' },
  { title: 'Summarize this article in one paragraph', icon: Search, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-500/10' },
  { title: 'How does AI work in a technical capacity', icon: Code, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-500/10' },
]

const historyItems = [
  { id: 1, title: 'Admin Panel Analysis', date: '2 hours ago', type: 'Analysis' },
  { id: 2, title: 'Q4 Revenue Growth Strategy', date: 'Yesterday', type: 'Strategic' },
  { id: 3, title: 'Customer Onboarding Flow', date: 'Dec 24', type: 'Draft' },
  { id: 4, title: 'Marketing Copy for V2', date: 'Dec 22', type: 'Creative' },
  { id: 5, title: 'API Integration Debugging', date: 'Dec 20', type: 'Technical' },
]

export default function AIAssistantPage() {
  const [message, setMessage] = useState('')
  const [isRecording, setIsRecording] = useState(false)
  const [showResult, setShowResult] = useState(false)
  const [isHistoryOpen, setIsHistoryOpen] = useState(false)

  const handleSend = () => {
    if (message.trim()) {
      setShowResult(true)
    }
  }

  return (
    <div className="flex flex-col h-full max-w-6xl mx-auto animate-in fade-in duration-700">
      {/* Top Header Controls */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl text-sm font-semibold dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-all shadow-sm">
            <Sparkles className="w-4 h-4 text-purple-500" />
            ChatGPT 4o
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </button>
          {showResult && (
            <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl text-sm font-semibold dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-all shadow-sm">
              Casual
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </button>
          )}
        </div>
        
        {showResult && (
          <div className="flex items-center gap-2 text-sm font-medium text-gray-400">
            <Plus className="w-4 h-4" />
            Collection / <span className="text-gray-900 dark:text-white">Admin Panel Analysis</span>
          </div>
        )}

        <div className="flex items-center gap-2">
          <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setIsHistoryOpen(true)}
            className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors"
          >
            <History className="w-5 h-5" />
          </button>
          <button 
            onClick={() => {setShowResult(false); setMessage('')}}
            className="flex items-center gap-2 px-4 py-2 bg-black dark:bg-white text-white dark:text-black rounded-xl text-sm font-bold hover:opacity-90 transition-all shadow-lg ml-2"
          >
            <Plus className="w-4 h-4" />
            New Thread
          </button>
        </div>
      </div>

      {/* History Sidebar Overlay */}
      {isHistoryOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div 
            className="absolute inset-0 bg-black/20 backdrop-blur-sm transition-opacity" 
            onClick={() => setIsHistoryOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 w-full max-w-sm flex">
            <div className="relative w-full bg-white dark:bg-gray-950 shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
              <div className="p-6 flex items-center justify-between border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-50 dark:bg-purple-500/10 rounded-lg">
                    <History className="w-5 h-5 text-purple-600" />
                  </div>
                  <h3 className="font-bold text-lg dark:text-white">Thread History</h3>
                </div>
                <button 
                  onClick={() => setIsHistoryOpen(false)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
                <div className="px-2 py-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input 
                      type="text" 
                      placeholder="Search history..." 
                      className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-xl py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-purple-500/20 dark:text-white"
                    />
                  </div>
                </div>

                <p className="px-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-4 mb-2">Recent Threads</p>
                
                {historyItems.map((item) => (
                  <button 
                    key={item.id}
                    className="w-full group flex items-start gap-4 p-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-900 transition-all text-left border border-transparent hover:border-gray-100 dark:hover:border-gray-800"
                  >
                    <div className="mt-1 p-2 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-50 dark:border-gray-700">
                      <MessageSquare className="w-4 h-4 text-gray-400 group-hover:text-purple-500 transition-colors" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-purple-600 uppercase tracking-tight">{item.type}</span>
                        <span className="text-[10px] text-gray-400 font-medium">{item.date}</span>
                      </div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white truncate group-hover:text-purple-600 transition-colors">
                        {item.title}
                      </h4>
                    </div>
                  </button>
                ))}

                <button className="w-full mt-4 flex items-center justify-center gap-2 p-3 text-xs font-bold text-gray-400 hover:text-purple-600 transition-colors">
                  View full history
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>

              <div className="p-6 border-t border-gray-100 dark:border-gray-800">
                <button className="w-full flex items-center justify-center gap-2 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl text-sm font-bold hover:opacity-90 transition-all shadow-lg">
                  <Plus className="w-4 h-4" />
                  Start New Thread
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {!showResult ? (
        /* Initial State - Inspired by Image 1 */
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

          <div className="text-center space-y-2">
            <h2 className="text-4xl font-normal dark:text-white tracking-tight">
              Good Afternoon, <span className="font-bold">Jason</span>
            </h2>
            <p className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-purple-600 to-gray-900 dark:from-white dark:via-purple-400 dark:to-white">
              What's on <span className="text-purple-600 dark:text-purple-400">your mind?</span>
            </p>
          </div>

          <div className="w-full max-w-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[2rem] p-4 shadow-xl shadow-purple-500/5 focus-within:ring-2 focus-within:ring-purple-500/20 transition-all">
            <div className="flex flex-col gap-4">
              <div className="px-4 pt-2">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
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
                  <button 
                    onClick={handleSend}
                    className="p-3 bg-black dark:bg-white text-white dark:text-black rounded-full hover:opacity-90 transition-all shadow-lg active:scale-95"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-6 text-center">Get started with an example below</p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {suggestedTasks.map((task, i) => (
                <button 
                  key={i} 
                  onClick={() => {setMessage(task.title); handleSend()}}
                  className="group bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-6 text-left hover:border-purple-500/30 hover:shadow-lg hover:shadow-purple-500/5 transition-all flex flex-col justify-between min-h-[160px]"
                >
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
      ) : (
        /* Results State - Inspired by Image 2 */
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-12 mt-4 overflow-hidden">
          <div className="lg:col-span-8 flex flex-col space-y-8 overflow-y-auto pr-4 custom-scrollbar pb-32">
            <div className="flex justify-end">
              <div className="bg-purple-100 dark:bg-purple-900/30 text-purple-900 dark:text-purple-100 px-6 py-3 rounded-2xl rounded-tr-none max-w-[80%] text-sm font-medium shadow-sm">
                {message}
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-3 text-sm font-bold text-gray-900 dark:text-white uppercase tracking-widest">
                <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
                  <Bot className="w-4 h-4 text-purple-600" />
                </div>
                Sources
              </div>
              <div className="flex flex-wrap gap-3">
                {[
                  { title: 'User Analytics Report', domain: 'admin.orchids.io', icon: BarChart3 },
                  { title: 'Revenue Breakdown Q4', domain: 'stripe.com', icon: CreditCard },
                  { title: 'Customer Feedback', domain: 'intercom.com', icon: MessageSquare },
                ].map((source, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 px-4 py-3 rounded-xl hover:shadow-md transition-all cursor-pointer group">
                    <source.icon className="w-4 h-4 text-purple-500" />
                    <div className="flex flex-col">
                      <span className="text-xs font-bold dark:text-white group-hover:text-purple-600 transition-colors">{source.title}</span>
                      <span className="text-[10px] text-gray-400">{source.domain} • {i + 1}</span>
                    </div>
                  </div>
                ))}
                <div className="flex items-center justify-center px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 text-[10px] font-bold text-gray-400 cursor-pointer hover:bg-gray-100">
                  +3 More
                </div>
              </div>
            </div>

            <div className="space-y-4">
               <div className="flex items-center gap-3 text-sm font-bold text-gray-900 dark:text-white uppercase tracking-widest">
                <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
                  <Sparkles className="w-4 h-4 text-purple-600" />
                </div>
                Results
              </div>
              <div className="prose prose-purple dark:prose-invert max-w-none text-gray-600 dark:text-gray-400">
                <p>Based on the latest admin panel metrics, here is a summary of your performance:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
                   <div className="p-6 bg-emerald-50 dark:bg-emerald-500/5 rounded-[2rem] border border-emerald-100 dark:border-emerald-500/10">
                      <h4 className="text-emerald-900 dark:text-emerald-400 font-bold mb-2">Growth:</h4>
                      <ul className="text-sm space-y-2 list-none p-0 m-0">
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          Total Users increased by 12.5% this month.
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          Active sessions peaking at 11:00 AM.
                        </li>
                      </ul>
                   </div>
                   <div className="p-6 bg-purple-50 dark:bg-purple-500/5 rounded-[2rem] border border-purple-100 dark:border-purple-500/10">
                      <h4 className="text-purple-900 dark:text-purple-400 font-bold mb-2">Revenue:</h4>
                      <ul className="text-sm space-y-2 list-none p-0 m-0">
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                          MRR is currently at $15,289.
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                          Churn rate decreased by 2%.
                        </li>
                      </ul>
                   </div>
                </div>
                <p>I recommend focusing on the <strong>US Market</strong> for the next campaign, as it shows the highest conversion rate (73%).</p>
              </div>
            </div>

            {/* Sticky Follow up input */}
            <div className="absolute bottom-10 left-0 right-0 max-w-2xl mx-auto px-4 z-20">
              <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border border-gray-100 dark:border-gray-800 rounded-2xl p-2 shadow-2xl flex items-center gap-2">
                <div className="p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <Paperclip className="w-4 h-4 text-gray-400" />
                </div>
                <input 
                  type="text" 
                  placeholder="Ask follow up question..." 
                  className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-2 dark:text-white"
                />
                <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <div className="w-6 h-3 bg-gray-200 dark:bg-gray-700 rounded-full relative">
                      <div className="absolute left-0.5 top-0.5 w-2 h-2 bg-white rounded-full shadow-sm" />
                    </div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase">Citation</span>
                </div>
                <button className="p-2 bg-black dark:bg-white text-white dark:text-black rounded-lg shadow-lg">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            {/* Sources sidebar section from image */}
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[2rem] p-6 space-y-6 shadow-sm">
               <h4 className="text-sm font-bold dark:text-white uppercase tracking-widest">Sources</h4>
               <div className="bg-gray-50 dark:bg-gray-800/50 border border-dashed border-gray-200 dark:border-gray-700 rounded-2xl p-8 flex flex-col items-center justify-center text-center">
                  <div className="p-4 bg-white dark:bg-gray-900 rounded-2xl shadow-sm mb-4">
                    <Plus className="w-6 h-6 text-gray-300" />
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">Add from connected knowledge or upload to thread.</p>
               </div>
               <div className="grid grid-cols-2 gap-3">
                  <button className="flex items-center justify-center gap-2 px-3 py-2.5 bg-gray-50 dark:bg-gray-800 rounded-xl text-[10px] font-bold text-gray-600 dark:text-gray-300 hover:bg-gray-100 transition-colors">
                    <Paperclip className="w-3 h-3" />
                    Upload file
                  </button>
                  <button className="flex items-center justify-center gap-2 px-3 py-2.5 bg-gray-50 dark:bg-gray-800 rounded-xl text-[10px] font-bold text-gray-600 dark:text-gray-300 hover:bg-gray-100 transition-colors">
                    <Search className="w-3 h-3" />
                    Browse
                  </button>
               </div>
            </div>

            {/* Suggested Tasks */}
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[2rem] p-6 space-y-4 shadow-sm">
               <h4 className="text-sm font-bold dark:text-white uppercase tracking-widest">Suggested tasks</h4>
               <div className="grid grid-cols-1 gap-2">
                 {[
                   'Give me itinerary',
                   'Explain me the public transportation route',
                   'Plan the holiday from financial stand point',
                 ].map((q, i) => (
                   <button key={i} className="text-left p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 hover:bg-purple-50 dark:hover:bg-purple-500/10 transition-colors text-xs font-semibold text-gray-600 dark:text-gray-300 border border-transparent hover:border-purple-200 dark:hover:border-purple-500/20">
                     {q}
                   </button>
                 ))}
               </div>
            </div>

             {/* Suggested Questions */}
             <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[2rem] p-6 space-y-4 shadow-sm">
               <h4 className="text-sm font-bold dark:text-white uppercase tracking-widest">Suggested questions</h4>
               <div className="grid grid-cols-1 gap-2">
                 {[
                   'Is the traffic bad?',
                   'What days are they open?',
                   'Is it suitable for me who doesn\'t like crowds?',
                 ].map((q, i) => (
                   <button key={i} className="text-left p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors text-xs font-semibold text-gray-600 dark:text-gray-300">
                     {q}
                   </button>
                 ))}
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
