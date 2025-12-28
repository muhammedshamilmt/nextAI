"use client"

import React from 'react'

export default function AnalyticsPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div>
        <h1 className="text-3xl font-bold mb-2">Analytics</h1>
        <p className="text-gray-400 text-sm">Deep dive into your application performance.</p>
      </div>
      
      <div className="bg-white border border-gray-100 rounded-[2rem] p-12 flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center">
          <span className="text-2xl">📈</span>
        </div>
        <div>
          <h3 className="text-xl font-bold">Analytics is warming up</h3>
          <p className="text-gray-400 max-w-xs">Once you have more traffic, detailed insights will appear here.</p>
        </div>
      </div>
    </div>
  )
}
