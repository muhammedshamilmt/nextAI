"use client"

import React from 'react'

export default function AnalyticsPage() {
  return (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div>
          <h1 className="text-2xl font-normal mb-1 dark:text-white">Analytics</h1>
          <p className="text-gray-400 text-xs">Deep dive into your application performance.</p>
        </div>
        
        <div className="bg-white dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 rounded-[1.5rem] p-12 flex flex-col items-center justify-center text-center space-y-4 shadow-sm">
          <div className="w-16 h-16 bg-gray-50 dark:bg-gray-800 rounded-2xl flex items-center justify-center border border-gray-100 dark:border-gray-800">
            <span className="text-2xl">📈</span>
          </div>
          <div>
            <h3 className="text-xl font-normal dark:text-white">Analytics is warming up</h3>
            <p className="text-gray-400 text-sm max-w-xs">Once you have more traffic, detailed insights will appear here.</p>
          </div>
        </div>
      </div>
  )
}
