"use client"

import React, { useState } from 'react'
import { 
  Search, 
  Filter, 
  Plus, 
  ChevronDown, 
  TrendingUp, 
  TrendingDown,
  ArrowUpRight,
  ChevronUp
} from 'lucide-react'
import { 
  AreaChart, 
  Area, 
  XAxis, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie
} from 'recharts'
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const chartData = [
  { name: '01 May', value: 42000 },
  { name: '05 May', value: 45000 },
  { name: '10 May', value: 40000 },
  { name: '15 May', value: 48000 },
  { name: '20 May', value: 46000 },
  { name: '25 May', value: 52000 },
  { name: '30 May', value: 55580 },
]

const invoices = [
  { id: 'INV-001', name: 'Amazon', email: 'finance@amazon.com', status: 'Unpaid', value: '$15,254', logo: 'https://www.google.com/s2/favicons?domain=amazon.com&sz=128' },
  { id: 'INV-002', name: 'HP', email: 'support@hp.com', status: 'Paid', value: '$8,254', logo: 'https://www.google.com/s2/favicons?domain=hp.com&sz=128' },
  { id: 'INV-003', name: 'Apple', email: 'support@apple.com', status: 'Paid', value: '$18,254', logo: 'https://www.google.com/s2/favicons?domain=apple.com&sz=128' },
  { id: 'INV-004', name: 'Mailchimp', email: 'finance@mailchimp.com', status: 'Paid', value: '$3,254', logo: 'https://www.google.com/s2/favicons?domain=mailchimp.com&sz=128' },
  { id: 'INV-005', name: 'Microsoft', email: 'finance@microsoft.com', status: 'Paid', value: '$10,254', logo: 'https://www.google.com/s2/favicons?domain=microsoft.com&sz=128' },
  { id: 'INV-006', name: 'Evernote', email: 'support@evernote.com', status: 'Unpaid', value: '$15,254', logo: 'https://www.google.com/s2/favicons?domain=evernote.com&sz=128' },
  { id: 'INV-007', name: 'Notion', email: 'support@notion.so', status: 'Paid', value: '$18,254', logo: 'https://www.google.com/s2/favicons?domain=notion.so&sz=128' },
  { id: 'INV-008', name: 'Spotify', email: 'finance@spotify.com', status: 'Paid', value: '$22,325', logo: 'https://www.google.com/s2/favicons?domain=spotify.com&sz=128' },
  { id: 'INV-009', name: 'Microsoft', email: 'finance@microsoft.com', status: 'Paid', value: '$10,254', logo: 'https://www.google.com/s2/favicons?domain=microsoft.com&sz=128' },
  { id: 'INV-010', name: 'Evernote', email: 'support@evernote.com', status: 'Unpaid', value: '$15,254', logo: 'https://www.google.com/s2/favicons?domain=evernote.com&sz=128' },
  { id: 'INV-011', name: 'Notion', email: 'support@notion.so', status: 'Paid', value: '$18,254', logo: 'https://www.google.com/s2/favicons?domain=notion.so&sz=128' },
  { id: 'INV-012', name: 'Spotify', email: 'finance@spotify.com', status: 'Paid', value: '$22,325', logo: 'https://www.google.com/s2/favicons?domain=spotify.com&sz=128' },
]

const gaugeData = [
  { name: 'Transaction', value: 55, color: '#10b981' }, // Green (Emerald 500)
  { name: 'Sales', value: 30, color: '#14b8a6' },      // Teal (Teal 500)
  { name: 'Payment', value: 15, color: '#64748b' },    // Bluish-gray (Slate 500)
]

const gaugeBackground = [
  { value: 100, color: '#f1f5f9' } // Light gray background track (Slate 100)
]

export default function PaymentsPage() {
  const [activeTab, setActiveTab] = useState('Total Transaction')

  return (
    <div className="p-6 space-y-8 animate-in fade-in duration-700 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-semibold dark:text-white">Payment</h1>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="default" className="bg-[#10b981] hover:bg-[#059669] text-white rounded-xl px-6 border-none shadow-sm">
              More Action <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem>Export CSV</DropdownMenuItem>
            <DropdownMenuItem>Generate Report</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-10 gap-8">
        {/* Left Column (Stats + Table) - Spans 7 columns (3.5/5 ratio) */}
        <div className="xl:col-span-7 space-y-8">
          {/* Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-[#1e293b] border border-gray-100 dark:border-gray-800 rounded-[1.5rem] p-6 shadow-sm">
              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">Total Transaction</p>
              <h2 className="text-3xl font-bold dark:text-white mb-2">$55,580</h2>
              <div className="flex items-center text-emerald-500 text-sm font-medium">
                <TrendingUp className="h-4 w-4 mr-1" />
                <span>3.9%</span>
                <span className="text-gray-400 ml-2 font-normal text-xs">Last month</span>
              </div>
            </div>
            <div className="bg-white dark:bg-[#1e293b] border border-gray-100 dark:border-gray-800 rounded-[1.5rem] p-6 shadow-sm">
              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">Total Sales</p>
              <div className="flex items-center gap-2 mb-2">
                <h2 className="text-3xl font-bold dark:text-white">$40,580</h2>
                <TrendingUp className="h-5 w-5 text-emerald-500" />
              </div>
              <div className="flex items-center text-emerald-500 text-sm font-medium">
                <TrendingUp className="h-4 w-4 mr-1" />
                <span>2.1%</span>
                <span className="text-gray-400 ml-2 font-normal text-xs">Last month</span>
              </div>
            </div>
            <div className="bg-white dark:bg-[#1e293b] border border-gray-100 dark:border-gray-800 rounded-[1.5rem] p-6 shadow-sm">
              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">Total Payment</p>
              <div className="flex items-center gap-2 mb-2">
                <h2 className="text-3xl font-bold dark:text-white">$15,580</h2>
                <TrendingDown className="h-5 w-5 text-red-500" />
              </div>
              <div className="flex items-center text-red-500 text-sm font-medium">
                <TrendingDown className="h-4 w-4 mr-1" />
                <span>1.9%</span>
                <span className="text-gray-400 ml-2 font-normal text-xs">Last month</span>
              </div>
            </div>
          </div>

            {/* Invoice Table Card */}
            <div className="bg-white dark:bg-[#1e293b] border border-gray-100 dark:border-gray-800 rounded-[1.5rem] overflow-hidden shadow-sm flex flex-col max-h-[700px]">
              <div className="p-6 flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 dark:border-gray-800">
                <h3 className="text-xl font-bold dark:text-white">All Invoice</h3>
                <div className="flex items-center gap-4 flex-1 max-w-md justify-end">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-gray-400">
                      <Search className="h-4 w-4" />
                      <span className="text-sm">Search</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400 border-l border-gray-100 dark:border-gray-800 pl-4">
                      <span className="text-sm font-medium">Filter</span>
                      <Filter className="h-4 w-4" />
                    </div>
                  </div>
                  <Button className="bg-[#10b981] hover:bg-[#059669] text-white rounded-xl h-10 px-4 shadow-sm border-none">
                    <Plus className="h-4 w-4 mr-1" /> Request Payment
                  </Button>
                </div>
              </div>

              <div className="overflow-y-auto flex-1 no-scrollbar">
                <table className="w-full text-left border-collapse">
                  <thead className="sticky top-0 bg-white dark:bg-[#1e293b] z-10 shadow-[0_1px_0_0_rgba(0,0,0,0.05)] dark:shadow-[0_1px_0_0_rgba(255,255,255,0.05)]">
                    <tr className="text-gray-400 text-xs font-medium">
                      <th className="px-6 py-4 w-12">
                        <input 
                          type="checkbox" 
                          className="w-4 h-4 rounded-md border-gray-200 dark:border-gray-700 text-[#10b981] focus:ring-[#10b981] accent-[#10b981] cursor-pointer transition-all hover:border-[#10b981]" 
                        />
                      </th>
                      <th className="px-6 py-4">Name</th>
                      <th className="px-6 py-4">Mail</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Value</th>
                      <th className="px-6 py-4 w-12"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                    {invoices.map((invoice) => (
                      <tr key={invoice.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors">
                        <td className="px-6 py-4">
                          <input 
                            type="checkbox" 
                            className="w-4 h-4 rounded-md border-gray-200 dark:border-gray-700 text-[#10b981] focus:ring-[#10b981] accent-[#10b981] cursor-pointer transition-all hover:border-[#10b981]" 
                          />
                        </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center overflow-hidden">
                            <img src={invoice.logo} alt={invoice.name} className="w-5 h-5 object-contain" />
                          </div>
                          <span className="font-medium dark:text-gray-200">{invoice.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-500 dark:text-gray-400 text-sm">{invoice.email}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-lg text-xs font-medium ${
                          invoice.status === 'Paid' 
                            ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400' 
                            : 'bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400'
                        }`}>
                          {invoice.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-semibold dark:text-white">{invoice.value}</td>
                      <td className="px-6 py-4 text-right">
                        <Link href={`/admin/payments/${invoice.id}`}>
                          <Button variant="ghost" size="icon" className="text-gray-400 hover:text-gray-600">
                            <ArrowUpRight className="h-4 w-4" />
                          </Button>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column (Charts) - Spans 3 columns (1.5/5 ratio) */}
        <div className="xl:col-span-3 space-y-8">
          {/* Monthly Transaction Card */}
          <div className="bg-white dark:bg-[#1e293b] border border-gray-100 dark:border-gray-800 rounded-[1.5rem] p-6 shadow-sm">
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-xl font-bold dark:text-white">Monthly Transaction</h3>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="rounded-xl border-gray-200 dark:border-gray-700 h-8 gap-2">
                    Monthly <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem>Weekly</DropdownMenuItem>
                  <DropdownMenuItem>Monthly</DropdownMenuItem>
                  <DropdownMenuItem>Yearly</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="flex gap-2 mb-6 bg-gray-50 dark:bg-[#0f172a] p-1 rounded-xl">
              {['Total Transaction', 'Total Sales', 'Total Payment'].map((tab) => (
                <Button 
                  key={tab}
                  size="sm" 
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 rounded-lg shadow-sm font-medium transition-all ${
                    activeTab === tab 
                      ? 'bg-[#10b981] text-white hover:bg-[#059669]' 
                      : 'bg-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400'
                  }`}
                  variant={activeTab === tab ? 'default' : 'ghost'}
                >
                  {tab}
                </Button>
              ))}
            </div>

            <div className="mb-2">
              <h4 className="text-3xl font-bold dark:text-white">$55,580</h4>
              <p className="text-gray-400 text-xs mt-1 leading-relaxed">This month day sale volume is 4.6% large than last month</p>
            </div>

            <div className="h-[200px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1e293b', 
                      borderColor: '#334155',
                      color: '#fff',
                      borderRadius: '12px'
                    }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#10b981" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorValue)" 
                  />
                  <XAxis dataKey="name" hide />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-between mt-2 text-xs text-gray-400 font-medium">
              <span>01 May</span>
              <span>30 May</span>
            </div>
          </div>

          {/* Transaction View Card */}
          <div className="bg-white dark:bg-[#1e293b] border border-gray-100 dark:border-gray-800 rounded-[1.5rem] p-6 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold dark:text-white">Transaction View</h3>
              <span className="text-2xl font-bold dark:text-white">$55,580</span>
            </div>

            <div className="h-[240px] relative flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  {/* Background Track */}
                  <Pie
                    data={gaugeBackground}
                    cx="50%"
                    cy="80%"
                    startAngle={180}
                    endAngle={0}
                    innerRadius={88}
                    outerRadius={115}
                    dataKey="value"
                    stroke="none"
                    isAnimationActive={false}
                  >
                    <Cell fill="#f1f5f9" className="dark:fill-gray-800" />
                  </Pie>
                  {/* Active Data */}
                  <Pie
                    data={gaugeData}
                    cx="50%"
                    cy="80%"
                    startAngle={180}
                    endAngle={0}
                    innerRadius={88}
                    outerRadius={115}
                    paddingAngle={6}
                    cornerRadius={10}
                    dataKey="value"
                    stroke="none"
                  >
                    {gaugeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute top-[55%] left-1/2 -translate-x-1/2 text-center w-full">
                <p className="text-3xl font-bold dark:text-white tracking-tight">$55,580</p>
                <p className="text-emerald-500 text-sm font-medium">Up 4.6% Growth</p>
              </div>
            </div>

            <div className="flex justify-center gap-6 mt-2">
              {gaugeData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
