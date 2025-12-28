"use client"

import React from 'react'

export default function HelpPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div>
        <h1 className="text-3xl font-bold mb-2">Help Center</h1>
        <p className="text-gray-400 text-sm">Find answers to your questions and get support.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: 'Documentation', description: 'Read our detailed guides', icon: '📚' },
          { title: 'API Reference', description: 'Explore our API endpoints', icon: '💻' },
          { title: 'Community', description: 'Join our discord server', icon: '💬' },
        ].map((item, i) => (
          <div key={i} className="bg-white border border-gray-100 rounded-[2rem] p-8 hover:border-[#10b981]/30 transition-all cursor-pointer group">
            <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform">
              {item.icon}
            </div>
            <h3 className="font-bold mb-1">{item.title}</h3>
            <p className="text-xs text-gray-400">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
