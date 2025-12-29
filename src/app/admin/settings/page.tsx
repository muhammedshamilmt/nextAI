"use client"

import React, { useState, useEffect } from 'react'
import { 
  Settings, 
  Shield, 
  Lock, 
  Database, 
  CreditCard, 
  Cpu, 
  History, 
  FileText, 
  Download, 
  CheckCircle2, 
  AlertCircle, 
  Mail, 
  Key,
  ChevronRight,
  Search,
  Filter,
  RefreshCw,
  Loader2,
  MoreVertical,
  ArrowRight,
  ShieldCheck,
  UserPlus,
  Trash2,
  ExternalLink,
  Copy,
  Zap,
  Sparkles,
  Plus
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from "@/components/ui/input-otp"

type Tab = 'general' | 'permissions' | 'security' | 'backups' | 'logs'
type BackupStep = 'idle' | 'sending_otp' | 'otp_entry' | 'checking' | 'downloading' | 'success'

const logs = [
  { id: 1, event: 'User Login', user: 'jason@orchids.ai', status: 'Success', time: '2 mins ago', type: 'Auth' },
  { id: 2, event: 'API Key Created', user: 'admin', status: 'Success', time: '1 hour ago', type: 'Security' },
  { id: 3, event: 'Database Backup', user: 'System', status: 'Success', time: '5 hours ago', type: 'System' },
  { id: 4, event: 'Failed Login Attempt', user: 'unknown', status: 'Failed', time: '12 hours ago', type: 'Auth' },
  { id: 5, event: 'Payment Gateway Sync', user: 'System', status: 'Success', time: '1 day ago', type: 'Billing' },
]

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<Tab>('general')
  const [backupStep, setBackupStep] = useState<BackupStep>('idle')
  const [otpValue, setOtpValue] = useState('')
  const [downloadProgress, setDownloadProgress] = useState(0)
  const [currentFile, setCurrentFile] = useState('')

  const filesToBackup = [
    'database_dump_v2.sql',
    'uploads_assets_final.zip',
    'system_configs_prod.json',
    'user_metadata_encrypted.bin',
    'audit_logs_dec_2025.csv'
  ]

  const handleStartBackup = () => {
    setBackupStep('sending_otp')
    setTimeout(() => {
      setBackupStep('otp_entry')
    }, 5000)
  }

  const handleOtpComplete = (value: string) => {
    setBackupStep('checking')
    setTimeout(() => {
      setBackupStep('downloading')
      startSimulatedDownload()
    }, 1000)
  }

  const startSimulatedDownload = async () => {
    for (let i = 0; i < filesToBackup.length; i++) {
      setCurrentFile(filesToBackup[i])
      setDownloadProgress(0)
      for (let p = 0; p <= 100; p += 20) {
        setDownloadProgress(p)
        await new Promise(r => setTimeout(r, 200))
      }
    }
    setBackupStep('success')
  }

  const tabs: { id: Tab; label: string; icon: any }[] = [
    { id: 'general', label: 'General', icon: Settings },
    { id: 'permissions', label: 'Permissions', icon: UserPlus },
    { id: 'security', label: 'Security', icon: ShieldCheck },
    { id: 'backups', label: 'Backups', icon: History },
    { id: 'logs', label: 'Logs', icon: FileText },
  ]

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-normal dark:text-white tracking-tight">
            System <span className="font-bold">Settings</span>
          </h1>
          <p className="text-gray-400 mt-2">Manage your platform architecture and security protocols.</p>
        </div>
        
        <div className="flex bg-gray-100 dark:bg-gray-900 p-1.5 rounded-2xl border border-gray-200 dark:border-gray-800">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all",
                activeTab === tab.id 
                  ? "bg-white dark:bg-gray-800 text-purple-600 dark:text-purple-400 shadow-sm" 
                  : "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="min-h-[600px]">
        {activeTab === 'general' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[2rem] p-8 shadow-sm">
                <h3 className="text-xl font-bold dark:text-white mb-8">Global Configuration</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Application Name</label>
                    <input type="text" defaultValue="Orchids AI" className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl px-5 py-3.5 text-sm focus:ring-2 focus:ring-purple-500/20 outline-none dark:text-white font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">System Identifier</label>
                    <input type="text" defaultValue="ORCH-PROD-001" className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl px-5 py-3.5 text-sm focus:ring-2 focus:ring-purple-500/20 outline-none dark:text-white font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Admin Contact</label>
                    <input type="email" defaultValue="admin@orchids.io" className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl px-5 py-3.5 text-sm focus:ring-2 focus:ring-purple-500/20 outline-none dark:text-white font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Timezone</label>
                    <select className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl px-5 py-3.5 text-sm focus:ring-2 focus:ring-purple-500/20 outline-none dark:text-white font-medium appearance-none">
                      <option>UTC (Coordinated Universal Time)</option>
                      <option>PST (Pacific Standard Time)</option>
                      <option>EST (Eastern Standard Time)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[2rem] p-8 shadow-sm">
                <h3 className="text-xl font-bold dark:text-white mb-6">Environment Variables</h3>
                <div className="space-y-4">
                  {[
                    { key: 'API_ENDPOINT', value: 'https://api.orchids.io/v1' },
                    { key: 'CDN_URL', value: 'https://cdn.orchids.io/assets' },
                  ].map((env, i) => (
                    <div key={i} className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl group transition-all hover:bg-purple-50 dark:hover:bg-purple-500/5 border border-transparent hover:border-purple-200 dark:hover:border-purple-500/20">
                      <div className="w-10 h-10 rounded-xl bg-white dark:bg-gray-900 flex items-center justify-center shadow-sm">
                        <Zap className="w-4 h-4 text-purple-500" />
                      </div>
                      <div className="flex-1">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{env.key}</p>
                        <p className="text-sm font-mono dark:text-white">{env.value}</p>
                      </div>
                      <button className="p-2 opacity-0 group-hover:opacity-100 transition-all hover:text-purple-500">
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-[2rem] p-8 text-white shadow-xl shadow-purple-500/20">
                <Sparkles className="w-8 h-8 mb-6" />
                <h4 className="text-xl font-bold mb-2">Pro Subscription</h4>
                <p className="text-purple-100 text-sm mb-6 leading-relaxed">You are currently on the Enterprise plan with full access to all AI features.</p>
                <button className="w-full py-3 bg-white text-purple-600 rounded-xl font-bold text-sm shadow-lg hover:bg-gray-50 transition-all">
                  Manage Plan
                </button>
              </div>

              <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[2rem] p-8 shadow-sm">
                <h4 className="text-sm font-bold dark:text-white uppercase tracking-widest mb-6">Maintenance</h4>
                <div className="space-y-4">
                  <button className="w-full flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl hover:bg-red-50 dark:hover:bg-red-500/5 group transition-all border border-transparent hover:border-red-200 dark:hover:border-red-500/20">
                    <span className="text-sm font-bold text-gray-600 dark:text-gray-300 group-hover:text-red-600">Flush Cache</span>
                    <RefreshCw className="w-4 h-4 text-gray-400 group-hover:text-red-500" />
                  </button>
                  <button className="w-full flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all">
                    <span className="text-sm font-bold text-gray-600 dark:text-gray-300">Rebuild Indices</span>
                    <Cpu className="w-4 h-4 text-gray-400" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'permissions' && (
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[3rem] p-8 shadow-sm animate-in fade-in slide-in-from-right-4 duration-500">
             <div className="flex items-center justify-between mb-8">
               <div>
                 <h3 className="text-2xl font-bold dark:text-white">System Permissions</h3>
                 <p className="text-gray-400 text-sm">Configure global application behaviors and system-wide access.</p>
               </div>
               <div className="flex items-center gap-2 px-6 py-2 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 rounded-2xl font-bold text-xs">
                 <ShieldCheck className="w-4 h-4" />
                 All Systems Operational
               </div>
             </div>

             <div className="space-y-4">
               {[
                 { name: 'Push Notifications', desc: 'Allow the system to send real-time browser alerts.', status: true, icon: Mail, type: 'Communication' },
                 { name: 'API Key Generation', desc: 'Enable administrators to create new secret integration keys.', status: true, icon: Key, type: 'Security' },
                 { name: 'Auto-Backups', desc: 'Automatically snapshot the database every 24 hours.', status: false, icon: Database, type: 'Storage' },
                 { name: 'Audit Logging', desc: 'Record every administrative action for security compliance.', status: true, icon: History, type: 'Compliance' },
                 { name: 'External Data Sync', desc: 'Allow synchronization with third-party CRM systems.', status: false, icon: RefreshCw, type: 'Integration' },
               ].map((perm, i) => (
                 <div key={i} className="flex items-center gap-6 p-6 bg-gray-50 dark:bg-gray-800/50 rounded-3xl group hover:shadow-md transition-all border border-transparent hover:border-gray-100 dark:hover:border-gray-700">
                   <div className="w-12 h-12 rounded-2xl bg-white dark:bg-gray-900 flex items-center justify-center shadow-sm">
                     <perm.icon className="w-5 h-5 text-purple-600" />
                   </div>
                   <div className="flex-1">
                     <div className="flex items-center gap-2">
                       <h4 className="font-bold dark:text-white text-lg">{perm.name}</h4>
                       <span className="text-[10px] font-bold px-2 py-0.5 bg-gray-200 dark:bg-gray-700 text-gray-500 rounded-md uppercase tracking-tighter">{perm.type}</span>
                     </div>
                     <p className="text-sm text-gray-400 font-medium">{perm.desc}</p>
                   </div>
                   <div className="flex items-center gap-6">
                     <div className={cn(
                       "flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer",
                       perm.status 
                         ? "bg-purple-100 dark:bg-purple-500/20 text-purple-600" 
                         : "bg-gray-100 dark:bg-gray-700 text-gray-400"
                     )}>
                       {perm.status ? 'Enabled' : 'Disabled'}
                       <div className={cn(
                         "w-8 h-4 rounded-full relative transition-colors",
                         perm.status ? "bg-purple-600" : "bg-gray-300 dark:bg-gray-600"
                       )}>
                         <div className={cn(
                           "absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all",
                           perm.status ? "right-0.5" : "left-0.5"
                         )} />
                       </div>
                     </div>
                     <button className="p-3 hover:bg-white dark:hover:bg-gray-900 rounded-xl transition-colors">
                       <Settings className="w-4 h-4 text-gray-400" />
                     </button>
                   </div>
                 </div>
               ))}
             </div>
          </div>
        )}

        {activeTab === 'security' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {[
                 { title: 'Database Connection', icon: Database, status: 'Connected', details: 'PostgreSQL • AWS RDS', color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-500/10' },
                 { title: 'Payment Gateway', icon: CreditCard, status: 'Active', details: 'Stripe • Live Mode', color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-500/10' },
                 { title: 'LLM Connection', icon: Cpu, status: 'Healthy', details: 'OpenAI • GPT-4o', color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-500/10' },
               ].map((item, i) => (
                 <div key={i} className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[2.5rem] p-8 shadow-sm group hover:shadow-xl transition-all">
                    <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110", item.bg)}>
                      <item.icon className={cn("w-7 h-7", item.color)} />
                    </div>
                    <h4 className="text-lg font-bold dark:text-white mb-2">{item.title}</h4>
                    <p className="text-sm text-gray-400 mb-6">{item.details}</p>
                    <div className="flex items-center justify-between">
                       <span className="flex items-center gap-2 text-xs font-bold text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 px-3 py-1.5 rounded-full">
                         <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                         {item.status}
                       </span>
                       <button className="text-xs font-bold text-purple-600 hover:underline">Configure</button>
                    </div>
                 </div>
               ))}
             </div>

             <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[3rem] p-10 shadow-sm">
                <div className="flex flex-col md:flex-row gap-12">
                   <div className="flex-1 space-y-6">
                      <h3 className="text-2xl font-bold dark:text-white">Security & Encryption</h3>
                      <p className="text-gray-400 leading-relaxed">Secure your application with multi-factor authentication and high-level encryption standards.</p>
                      
                      <div className="space-y-4 pt-4">
                        <div className="flex items-center justify-between p-5 bg-gray-50 dark:bg-gray-800 rounded-3xl border border-transparent hover:border-purple-200 transition-all">
                           <div className="flex items-center gap-4">
                              <div className="p-3 bg-white dark:bg-gray-900 rounded-2xl shadow-sm">
                                <Lock className="w-5 h-5 text-purple-600" />
                              </div>
                              <div>
                                <h5 className="font-bold dark:text-white">Two-Factor Auth</h5>
                                <p className="text-xs text-gray-400">Add an extra layer of security.</p>
                              </div>
                           </div>
                           <div className="w-12 h-6 bg-purple-600 rounded-full relative cursor-pointer">
                              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-md" />
                           </div>
                        </div>

                        <div className="flex items-center justify-between p-5 bg-gray-50 dark:bg-gray-800 rounded-3xl border border-transparent hover:border-purple-200 transition-all">
                           <div className="flex items-center gap-4">
                              <div className="p-3 bg-white dark:bg-gray-900 rounded-2xl shadow-sm">
                                <Shield className="w-5 h-5 text-emerald-600" />
                              </div>
                              <div>
                                <h5 className="font-bold dark:text-white">SSL Pinning</h5>
                                <p className="text-xs text-gray-400">Prevent MITM attacks.</p>
                              </div>
                           </div>
                           <div className="w-12 h-6 bg-gray-200 dark:bg-gray-700 rounded-full relative cursor-pointer">
                              <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-md" />
                           </div>
                        </div>
                      </div>
                   </div>

                   <div className="md:w-80 bg-gray-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 blur-3xl rounded-full -mr-16 -mt-16" />
                      <ShieldCheck className="w-10 h-10 text-purple-400 mb-6" />
                      <h4 className="text-lg font-bold mb-2">Security Score</h4>
                      <div className="text-4xl font-bold mb-4">98<span className="text-lg text-gray-500">/100</span></div>
                      <p className="text-sm text-gray-400 leading-relaxed mb-8">Your system meets 98% of the global security compliance standards.</p>
                      <button className="w-full py-3 bg-purple-600 rounded-2xl text-sm font-bold shadow-lg shadow-purple-900/40 hover:bg-purple-500 transition-all">
                        Run Full Audit
                      </button>
                   </div>
                </div>
             </div>

             <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[3rem] p-10 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-2xl font-bold dark:text-white">AI Model Connectivity</h3>
                    <p className="text-gray-400 text-sm">Real-time status of your integrated large language models.</p>
                  </div>
                  <button className="p-3 bg-gray-50 dark:bg-gray-800 rounded-2xl hover:rotate-180 transition-all duration-700">
                    <RefreshCw className="w-5 h-5 text-gray-400" />
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { name: 'OpenAI', model: 'GPT-4o', status: 'Connected', icon: Sparkles, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-500/10' },
                    { name: 'Anthropic', model: 'Claude 3.5', status: 'Connected', icon: Zap, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-500/10' },
                    { name: 'Google', model: 'Gemini Pro', status: 'Disconnected', icon: Cpu, color: 'text-gray-400', bg: 'bg-gray-100 dark:bg-gray-800' },
                    { name: 'Meta', model: 'Llama 3.1', status: 'Standby', icon: Settings, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-500/10' },
                  ].map((llm, i) => (
                    <div key={i} className="p-6 bg-gray-50 dark:bg-gray-800/50 rounded-[2.5rem] border border-transparent hover:border-gray-200 dark:hover:border-gray-700 transition-all group">
                       <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110", llm.bg)}>
                         <llm.icon className={cn("w-6 h-6", llm.color)} />
                       </div>
                       <h4 className="font-bold dark:text-white mb-1">{llm.name}</h4>
                       <p className="text-xs text-gray-400 mb-4">{llm.model}</p>
                       <div className="flex items-center justify-between">
                          <span className={cn(
                            "text-[10px] font-bold px-2.5 py-1 rounded-full",
                            llm.status === 'Connected' ? "bg-emerald-500/10 text-emerald-500" : 
                            llm.status === 'Standby' ? "bg-blue-500/10 text-blue-500" : "bg-gray-500/10 text-gray-500"
                          )}>
                            {llm.status}
                          </span>
                          <button className="text-gray-400 hover:text-purple-600 transition-colors">
                            <ExternalLink className="w-4 h-4" />
                          </button>
                       </div>
                    </div>
                  ))}
                </div>
             </div>
          </div>
        )}

        {activeTab === 'backups' && (
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[3rem] p-12 shadow-sm animate-in fade-in slide-in-from-right-4 duration-500 text-center flex flex-col items-center justify-center min-h-[500px]">
             <div className="w-20 h-20 bg-purple-50 dark:bg-purple-500/10 rounded-3xl flex items-center justify-center mb-8">
                <History className="w-10 h-10 text-purple-600" />
             </div>
             <h3 className="text-3xl font-bold dark:text-white mb-4">System Backups</h3>
             <p className="text-gray-400 max-w-md mx-auto mb-12">Regularly back up your entire system data including files, databases, and metadata to ensure zero data loss.</p>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-2xl mb-12">
                <div className="p-8 bg-gray-50 dark:bg-gray-800/50 rounded-[2rem] border border-transparent hover:border-gray-200 dark:hover:border-gray-700 transition-all">
                   <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Last Backup</p>
                   <p className="text-xl font-bold dark:text-white">Dec 27, 2025</p>
                   <p className="text-xs text-emerald-500 font-bold mt-1">Successfully stored</p>
                </div>
                <div className="p-8 bg-gray-50 dark:bg-gray-800/50 rounded-[2rem] border border-transparent hover:border-gray-200 dark:hover:border-gray-700 transition-all">
                   <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Total Size</p>
                   <p className="text-xl font-bold dark:text-white">12.4 GB</p>
                   <p className="text-xs text-gray-400 font-bold mt-1">AWS S3 Storage</p>
                </div>
             </div>

             <button 
               onClick={handleStartBackup}
               className="flex items-center gap-3 px-10 py-4 bg-purple-600 text-white rounded-[2rem] font-bold text-lg shadow-2xl shadow-purple-500/30 hover:bg-purple-500 hover:scale-105 active:scale-95 transition-all"
             >
               <Download className="w-6 h-6" />
               Backup Now
             </button>

             {/* Backup Overlay Flow */}
             <AnimatePresence>
               {backupStep !== 'idle' && (
                 <motion.div 
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   exit={{ opacity: 0 }}
                   className="fixed inset-0 z-[100] flex items-center justify-center p-4"
                 >
                   <div className="absolute inset-0 bg-black/60 backdrop-blur-xl" onClick={() => backupStep === 'success' && setBackupStep('idle')} />
                   
                   <motion.div 
                     initial={{ scale: 0.9, opacity: 0, y: 20 }}
                     animate={{ scale: 1, opacity: 1, y: 0 }}
                     exit={{ scale: 0.9, opacity: 0, y: 20 }}
                     className="relative w-full max-w-md bg-white dark:bg-gray-950 rounded-[3rem] p-10 shadow-2xl overflow-hidden"
                   >
                     {backupStep === 'sending_otp' && (
                       <div className="text-center space-y-8 py-4">
                         <div className="relative mx-auto w-20 h-20">
                            <div className="absolute inset-0 bg-purple-500/20 rounded-full animate-ping" />
                            <div className="relative w-20 h-20 bg-purple-600 rounded-3xl flex items-center justify-center shadow-xl">
                               <Mail className="w-10 h-10 text-white" />
                            </div>
                         </div>
                         <div className="space-y-2">
                           <h4 className="text-2xl font-bold dark:text-white">Security Verification</h4>
                           <p className="text-gray-400 text-sm">Sending OTP code to your registered email address...</p>
                         </div>
                         <div className="flex justify-center gap-2">
                            {[1,2,3].map(i => (
                              <motion.div 
                                key={i}
                                animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                                className="w-2 h-2 rounded-full bg-purple-600" 
                              />
                            ))}
                         </div>
                       </div>
                     )}

                     {backupStep === 'otp_entry' && (
                        <div className="text-center space-y-8 py-4">
                           <div className="w-20 h-20 bg-emerald-50 dark:bg-emerald-500/10 rounded-3xl flex items-center justify-center mx-auto">
                              <Key className="w-10 h-10 text-emerald-600" />
                           </div>
                           <div className="space-y-2">
                              <h4 className="text-2xl font-bold dark:text-white">Enter OTP</h4>
                              <p className="text-gray-400 text-sm">Please enter the 6-digit code sent to admin@orchids.io</p>
                           </div>
                           <div className="flex justify-center">
                             <InputOTP maxLength={6} onComplete={handleOtpComplete} value={otpValue} onChange={setOtpValue}>
                                <InputOTPGroup>
                                  <InputOTPSlot index={0} className="w-12 h-14 rounded-xl border-gray-200 dark:border-gray-800 text-xl font-bold" />
                                  <InputOTPSlot index={1} className="w-12 h-14 rounded-xl border-gray-200 dark:border-gray-800 text-xl font-bold" />
                                  <InputOTPSlot index={2} className="w-12 h-14 rounded-xl border-gray-200 dark:border-gray-800 text-xl font-bold" />
                                </InputOTPGroup>
                                <InputOTPSeparator />
                                <InputOTPGroup>
                                  <InputOTPSlot index={3} className="w-12 h-14 rounded-xl border-gray-200 dark:border-gray-800 text-xl font-bold" />
                                  <InputOTPSlot index={4} className="w-12 h-14 rounded-xl border-gray-200 dark:border-gray-800 text-xl font-bold" />
                                  <InputOTPSlot index={5} className="w-12 h-14 rounded-xl border-gray-200 dark:border-gray-800 text-xl font-bold" />
                                </InputOTPGroup>
                             </InputOTP>
                           </div>
                           <button className="text-xs font-bold text-gray-400 hover:text-purple-600">Didn't receive code? Resend</button>
                        </div>
                     )}

                     {backupStep === 'checking' && (
                        <div className="text-center space-y-8 py-4">
                           <Loader2 className="w-16 h-16 text-purple-600 animate-spin mx-auto" />
                           <h4 className="text-2xl font-bold dark:text-white">Verifying...</h4>
                        </div>
                     )}

                     {backupStep === 'downloading' && (
                        <div className="space-y-8 py-4">
                           <div className="text-center space-y-2">
                              <h4 className="text-2xl font-bold dark:text-white">Processing Backup</h4>
                              <p className="text-gray-400 text-sm">Synthesizing platform data into encrypted archive...</p>
                           </div>
                           
                           <div className="space-y-6">
                              <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800">
                                 <div className="flex items-center justify-between mb-3">
                                    <span className="text-xs font-bold text-purple-600 font-mono truncate max-w-[200px]">{currentFile}</span>
                                    <span className="text-xs font-bold dark:text-white">{downloadProgress}%</span>
                                 </div>
                                 <div className="w-full h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                                    <motion.div 
                                      className="h-full bg-purple-600" 
                                      initial={{ width: 0 }}
                                      animate={{ width: `${downloadProgress}%` }}
                                    />
                                 </div>
                              </div>

                              <div className="space-y-3">
                                 {filesToBackup.map((f, i) => (
                                   <div key={i} className="flex items-center gap-3">
                                      {filesToBackup.indexOf(currentFile) > i ? (
                                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                      ) : filesToBackup.indexOf(currentFile) === i ? (
                                        <Loader2 className="w-4 h-4 text-purple-600 animate-spin" />
                                      ) : (
                                        <div className="w-4 h-4 rounded-full border-2 border-gray-200 dark:border-gray-800" />
                                      )}
                                      <span className={cn(
                                        "text-[10px] font-bold tracking-tight uppercase",
                                        filesToBackup.indexOf(currentFile) > i ? "text-gray-400 line-through" : "dark:text-white"
                                      )}>{f}</span>
                                   </div>
                                 ))}
                              </div>
                           </div>
                        </div>
                     )}

                     {backupStep === 'success' && (
                        <div className="text-center space-y-8 py-4">
                           <div className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-emerald-500/20">
                              <CheckCircle2 className="w-14 h-14 text-white" />
                           </div>
                           <div className="space-y-2">
                              <h4 className="text-3xl font-bold dark:text-white">Success!</h4>
                              <p className="text-gray-400 text-sm">Backup completed and zip file downloaded successfully.</p>
                           </div>
                           <div className="pt-4">
                              <button 
                                onClick={() => setBackupStep('idle')}
                                className="w-full py-4 bg-gray-900 dark:bg-white text-white dark:text-black rounded-2xl font-bold shadow-xl"
                              >
                                Done
                              </button>
                           </div>
                        </div>
                     )}
                   </motion.div>
                 </motion.div>
               )}
             </AnimatePresence>
          </div>
        )}

        {activeTab === 'logs' && (
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[3rem] overflow-hidden shadow-sm animate-in fade-in slide-in-from-right-4 duration-500">
             <div className="p-8 border-b border-gray-50 dark:border-gray-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-bold dark:text-white">System Logs</h3>
                  <p className="text-gray-400 text-sm">Real-time audit trail of all platform activities.</p>
                </div>
                <div className="flex items-center gap-3">
                   <div className="relative">
                     <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                     <input type="text" placeholder="Search events..." className="bg-gray-50 dark:bg-gray-800 border-none rounded-2xl pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-purple-500/20 dark:text-white" />
                   </div>
                   <button className="p-2.5 bg-gray-50 dark:bg-gray-800 rounded-2xl hover:bg-gray-100 transition-colors">
                     <Filter className="w-5 h-5 text-gray-500" />
                   </button>
                </div>
             </div>

             <div className="overflow-x-auto">
                <table className="w-full">
                   <thead>
                      <tr className="text-left bg-gray-50/50 dark:bg-gray-800/30">
                         <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Event</th>
                         <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">User / Origin</th>
                         <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Type</th>
                         <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
                         <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-right">Time</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                      {logs.map((log) => (
                        <tr key={log.id} className="group hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                           <td className="px-8 py-6">
                              <div className="flex items-center gap-3">
                                 <div className="p-2 bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-100 dark:border-gray-800 group-hover:border-purple-200">
                                   <Zap className="w-4 h-4 text-purple-500" />
                                 </div>
                                 <span className="text-sm font-bold dark:text-white">{log.event}</span>
                              </div>
                           </td>
                           <td className="px-8 py-6">
                              <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">{log.user}</span>
                           </td>
                           <td className="px-8 py-6">
                              <span className="text-xs font-bold text-gray-400 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">{log.type}</span>
                           </td>
                           <td className="px-8 py-6">
                              <span className={cn(
                                "flex items-center gap-1.5 text-xs font-bold",
                                log.status === 'Success' ? "text-emerald-500" : "text-red-500"
                              )}>
                                 <div className={cn("w-1.5 h-1.5 rounded-full", log.status === 'Success' ? "bg-emerald-500" : "bg-red-500")} />
                                 {log.status}
                              </span>
                           </td>
                           <td className="px-8 py-6 text-right">
                              <span className="text-xs text-gray-400 font-bold">{log.time}</span>
                           </td>
                        </tr>
                      ))}
                   </tbody>
                </table>
             </div>

             <div className="p-8 border-t border-gray-50 dark:border-gray-800 flex items-center justify-between">
                <span className="text-xs text-gray-400 font-bold">Showing 5 of 1,284 events</span>
                <div className="flex items-center gap-2">
                   <button className="px-4 py-2 text-xs font-bold text-gray-400 hover:text-purple-600">Previous</button>
                   <button className="px-4 py-2 bg-purple-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-purple-500/20">Next</button>
                </div>
             </div>
          </div>
        )}
      </div>
    </div>
  )
}
