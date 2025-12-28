"use client"

import React, { useState } from 'react'
import { 
  Search, 
  Filter, 
  Plus, 
  MoreHorizontal, 
  ChevronDown, 
  Mail, 
  ShieldCheck, 
  Clock, 
  ArrowUpRight,
  ExternalLink,
  Crown
} from 'lucide-react'
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const users = [
  { 
    id: 'USR-001', 
    name: 'Sarah Jenkins', 
    email: 'sarah.j@example.com', 
    role: 'Admin', 
    status: 'Active', 
    joined: 'Jan 12, 2024',
    isPremium: true,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'
  },
  { 
    id: 'USR-002', 
    name: 'Michael Chen', 
    email: 'm.chen@techcorp.io', 
    role: 'User', 
    status: 'Active', 
    joined: 'Feb 05, 2024',
    isPremium: false,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael'
  },
  { 
    id: 'USR-003', 
    name: 'Alex Rodriguez', 
    email: 'alex.rod@design.co', 
    role: 'Editor', 
    status: 'Inactive', 
    joined: 'Mar 15, 2024',
    isPremium: true,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex'
  },
  { 
    id: 'USR-004', 
    name: 'Emily Watson', 
    email: 'emily.w@startup.ai', 
    role: 'User', 
    status: 'Active', 
    joined: 'Apr 20, 2024',
    isPremium: false,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily'
  },
  { 
    id: 'USR-005', 
    name: 'David Kim', 
    email: 'd.kim@global.com', 
    role: 'Admin', 
    status: 'Active', 
    joined: 'May 02, 2024',
    isPremium: true,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David'
  },
  { 
    id: 'USR-006', 
    name: 'Lisa Brown', 
    email: 'lisa.b@webflow.com', 
    role: 'User', 
    status: 'Active', 
    joined: 'Jun 10, 2024',
    isPremium: false,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa'
  },
  { 
    id: 'USR-007', 
    name: 'James Wilson', 
    email: 'james.w@cloud.net', 
    role: 'Editor', 
    status: 'Active', 
    joined: 'Jul 22, 2024',
    isPremium: true,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James'
  },
  { 
    id: 'USR-008', 
    name: 'Sofia Garcia', 
    email: 'sofia.g@creative.ca', 
    role: 'User', 
    status: 'Inactive', 
    joined: 'Aug 05, 2024',
    isPremium: false,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sofia'
  }
]

export default function UsersPage() {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="p-6 space-y-8 animate-in fade-in duration-700 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-semibold dark:text-white">Users</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Manage and monitor your application users</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl border-gray-200 dark:border-gray-800 h-11 px-6">
            Export List
          </Button>
          <Button className="bg-[#10b981] hover:bg-[#059669] text-white rounded-xl h-11 px-6 border-none shadow-sm">
            <Plus className="mr-2 h-4 w-4" /> Add New User
          </Button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-[#1e293b] p-4 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
        <div className="flex items-center gap-4 flex-1 max-w-md">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input 
              placeholder="Search users..." 
              className="pl-10 h-11 rounded-xl border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-[#0f172a] focus-visible:ring-[#10b981]"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button variant="outline" className="h-11 rounded-xl border-gray-100 dark:border-gray-800 gap-2">
            <Filter className="h-4 w-4" /> Filter
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-400 mr-2">Sort by:</span>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-11 rounded-xl gap-2 font-medium">
                Recently Joined <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Name (A-Z)</DropdownMenuItem>
              <DropdownMenuItem>Recently Joined</DropdownMenuItem>
              <DropdownMenuItem>Role</DropdownMenuItem>
              <DropdownMenuItem>Status</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white dark:bg-[#1e293b] border border-gray-100 dark:border-gray-800 rounded-[1.5rem] overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-gray-400 text-xs font-medium border-b border-gray-50 dark:border-gray-800">
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Joined Date</th>
                <th className="px-6 py-4">Badge</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10 border border-gray-100 dark:border-gray-800">
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-gray-100">{user.name}</p>
                        <p className="text-xs text-gray-400 flex items-center gap-1">
                          <Mail className="h-3 w-3" /> {user.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                      <ShieldCheck className="h-4 w-4 text-[#10b981]" />
                      {user.role}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      user.status === 'Active' 
                        ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400' 
                        : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                        user.status === 'Active' ? 'bg-emerald-500' : 'bg-gray-400'
                      }`} />
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                      <Clock className="h-4 w-4" />
                      {user.joined}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {user.isPremium ? (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400 text-[10px] font-bold uppercase tracking-wider gap-1 border border-amber-100 dark:border-amber-500/20 shadow-sm">
                        <Crown className="h-3 w-3 fill-amber-500" /> Premium Client
                      </span>
                    ) : (
                      <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">Free Plan</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link href={`/admin/users/${user.id}`}>
                        <Button variant="ghost" size="sm" className="h-9 rounded-lg gap-2 text-gray-500 hover:text-[#10b981] hover:bg-emerald-50 dark:hover:bg-emerald-500/10">
                          View Details <ArrowUpRight className="h-4 w-4" />
                        </Button>
                      </Link>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg text-gray-400 hover:text-gray-600">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Edit Profile</DropdownMenuItem>
                          <DropdownMenuItem>View Activity</DropdownMenuItem>
                          <DropdownMenuItem className="text-red-500 focus:text-red-500">Suspend User</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-gray-50 dark:border-gray-800 flex items-center justify-between">
          <p className="text-sm text-gray-400">Showing 8 of 1,240 users</p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled className="rounded-lg h-9">Previous</Button>
            <Button variant="outline" size="sm" className="rounded-lg h-9">Next</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
