"use client"

import React from 'react'

export default function ModelsPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div>
        <h1 className="text-3xl font-normal mb-2 dark:text-white">Models</h1>
        <p className="text-gray-400 text-sm">Manage your AI models and configurations.</p>
      </div>
      
      <div className="bg-white dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 rounded-[2rem] p-12 flex flex-col items-center justify-center text-center space-y-4 shadow-sm">
        <div className="w-16 h-16 bg-gray-50 dark:bg-gray-800 rounded-2xl flex items-center justify-center">
          <span className="text-2xl">🤖</span>
        </div>
        <div>
          <h3 className="text-xl font-normal dark:text-white">No models found</h3>
          <p className="text-gray-400 max-w-xs">Start by creating your first AI model to see it here.</p>
        </div>
        <button className="bg-[#10b981] text-white px-6 py-2.5 rounded-xl font-semibold text-sm shadow-lg shadow-[#10b981]/20 hover:bg-[#0ea876] transition-colors">
          Create Model
        </button>
      </div>
    </div>
  )
}
