"use client"

import React, { useState } from 'react'
import { 
  Search, 
  Filter, 
  Plus, 
  MoreHorizontal, 
  ChevronDown, 
  TrendingUp, 
  TrendingDown,
  ArrowUpRight,
  Download,
  Mail,
  MoreVertical
} from 'lucide-react'
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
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
import { Badge } from "@/components/ui/badge"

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
]

const gaugeData = [
  { name: 'Transaction', value: 55580, color: '#3b82f6' },
  { name: 'Sales', value: 40580, color: '#10b981' },
  { name: 'Payment', value: 15580, color: '#f59e0b' },
]

export default function PaymentsPage() {
  return (
    <div className="p-6 space-y-8 animate-in fade-in duration-700 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-semibold dark:text-white">Payment</h1>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="default" className="bg-[#f44336] hover:bg-[#d32f2f] text-white rounded-xl px-6">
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

      {/* Stats Grid */}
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
          <h2 className="text-3xl font-bold dark:text-white mb-2">$40,580</h2>
          <div className="flex items-center text-emerald-500 text-sm font-medium">
            <TrendingUp className="h-4 w-4 mr-1" />
            <span>2.1%</span>
            <span className="text-gray-400 ml-2 font-normal text-xs">Last month</span>
          </div>
        </div>
        <div className="bg-white dark:bg-[#1e293b] border border-gray-100 dark:border-gray-800 rounded-[1.5rem] p-6 shadow-sm">
          <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">Total Payment</p>
          <h2 className="text-3xl font-bold dark:text-white mb-2">$15,580</h2>
          <div className="flex items-center text-red-500 text-sm font-medium">
            <TrendingDown className="h-4 w-4 mr-1" />
            <span>1.9%</span>
            <span className="text-gray-400 ml-2 font-normal text-xs">Last month</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Invoice Table */}
        <div className="xl:col-span-2 bg-white dark:bg-[#1e293b] border border-gray-100 dark:border-gray-800 rounded-[1.5rem] overflow-hidden shadow-sm">
          <div className="p-6 flex flex-wrap items-center justify-between gap-4">
            <h3 className="text-xl font-bold dark:text-white">All Invoice</h3>
            <div className="flex items-center gap-4 flex-1 max-w-md">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input placeholder="Search" className="pl-10 bg-gray-50 dark:bg-[#0f172a] border-none rounded-xl" />
              </div>
              <Button variant="ghost" className="text-gray-500">
                Filter <Filter className="ml-2 h-4 w-4" />
              </Button>
              <Button className="bg-[#f44336] hover:bg-[#d32f2f] text-white rounded-xl">
                <Plus className="h-4 w-4 mr-1" /> Request Payment
              </Button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-800 text-gray-400 text-xs uppercase tracking-wider">
                  <th className="px-6 py-4 font-medium"><input type="checkbox" className="rounded" /></th>
                  <th className="px-6 py-4 font-medium">Name</th>
                  <th className="px-6 py-4 font-medium">Mail</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium text-right">Value</th>
                  <th className="px-6 py-4 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                {invoices.map((invoice) => (
                  <tr key={invoice.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group">
                    <td className="px-6 py-4"><input type="checkbox" className="rounded" /></td>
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
                    <td className="px-6 py-4 text-right font-semibold dark:text-white">{invoice.value}</td>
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

        {/* Charts Column */}
        <div className="space-y-8">
          {/* Monthly Transaction Chart */}
          <div className="bg-white dark:bg-[#1e293b] border border-gray-100 dark:border-gray-800 rounded-[1.5rem] p-6 shadow-sm">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-xl font-bold dark:text-white">Monthly Transaction</h3>
                <p className="text-gray-400 text-xs mt-1">This month day sale volume is 4.6% large than last month</p>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="rounded-xl border-gray-200 dark:border-gray-700">
                    Monthly <ChevronDown className="ml-2 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem>Weekly</DropdownMenuItem>
                  <DropdownMenuItem>Monthly</DropdownMenuItem>
                  <DropdownMenuItem>Yearly</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="flex gap-2 mb-8 bg-gray-50 dark:bg-[#0f172a] p-1 rounded-xl">
              <Button size="sm" className="flex-1 bg-black text-white dark:bg-white dark:text-black rounded-lg shadow-sm">Total Transaction</Button>
              <Button size="sm" variant="ghost" className="flex-1 text-gray-500 hover:text-gray-700 dark:text-gray-400">Total Sales</Button>
              <Button size="sm" variant="ghost" className="flex-1 text-gray-500 hover:text-gray-700 dark:text-gray-400">Total Payment</Button>
            </div>

            <div className="mb-4">
              <h4 className="text-3xl font-bold dark:text-white">$55,580</h4>
            </div>

            <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f44336" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#f44336" stopOpacity={0}/>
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
                    stroke="#f44336" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorValue)" 
                  />
                  <XAxis dataKey="name" hide />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-between mt-2 text-xs text-gray-400 font-medium px-2">
              <span>01 May</span>
              <span>30 May</span>
            </div>
          </div>

          {/* Transaction View Gauge */}
          <div className="bg-white dark:bg-[#1e293b] border border-gray-100 dark:border-gray-800 rounded-[1.5rem] p-6 shadow-sm">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold dark:text-white">Transaction View</h3>
              <span className="text-3xl font-bold dark:text-white">$55,580</span>
            </div>

            <div className="h-[240px] relative flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={gaugeData}
                    cx="50%"
                    cy="80%"
                    startAngle={180}
                    endAngle={0}
                    innerRadius={80}
                    outerRadius={110}
                    paddingAngle={0}
                    dataKey="value"
                  >
                    {gaugeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute top-[60%] left-1/2 -translate-x-1/2 text-center">
                <p className="text-2xl font-bold dark:text-white">$55,580</p>
                <p className="text-emerald-500 text-sm font-medium">Up 4.6% Growth</p>
              </div>
            </div>

            <div className="flex justify-center gap-6 mt-4">
              {gaugeData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-gray-500 dark:text-gray-400">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
