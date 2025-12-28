"use client"

import React from 'react'

export default function PaymentsPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div>
        <h1 className="text-3xl font-normal mb-2 dark:text-white">Payments</h1>
        <p className="text-gray-400 text-sm">Monitor your revenue and transaction history.</p>
      </div>
      
      <div className="bg-white dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 rounded-[2rem] p-12 flex flex-col items-center justify-center text-center space-y-4 shadow-sm">
        <div className="w-16 h-16 bg-gray-50 dark:bg-gray-800 rounded-2xl flex items-center justify-center">
          <span className="text-2xl">💰</span>
        </div>
        <div>
          <h3 className="text-xl font-normal dark:text-white">No payments yet</h3>
          <p className="text-gray-400 max-w-xs">Your transaction history will appear here once you start receiving payments.</p>
        </div>
      </div>
    </div>
  )
}
