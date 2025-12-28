"use client"

import React from 'react'

export default function SettingsPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div>
        <h1 className="text-3xl font-normal mb-2 dark:text-white">Settings</h1>
        <p className="text-gray-400 text-sm">Configure your application and account settings.</p>
      </div>
      
      <div className="bg-white dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 rounded-[2rem] p-8 space-y-8 shadow-sm">
        <div className="space-y-4">
          <h3 className="text-lg font-normal dark:text-white">General Settings</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Application Name</label>
              <input type="text" defaultValue="Orchids" className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-[#10b981]/20 outline-none dark:text-white" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Support Email</label>
              <input type="email" defaultValue="support@orchids.ai" className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-[#10b981]/20 outline-none dark:text-white" />
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 dark:border-gray-800 flex justify-end">
          <button className="bg-[#10b981] text-white px-8 py-2.5 rounded-xl font-semibold text-sm shadow-lg shadow-[#10b981]/20 hover:bg-[#0ea876] transition-colors">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  )
}
