"use client"

import React from 'react'

export default function PaymentsPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div>
        <h1 className="text-3xl font-bold mb-2">Payments</h1>
        <p className="text-gray-400 text-sm">Monitor your revenue and transaction history.</p>
      </div>
      
      <div className="bg-white border border-gray-100 rounded-[2rem] p-12 flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center">
          <span className="text-2xl">💰</span>
        </div>
        <div>
          <h3 className="text-xl font-bold">No payments yet</h3>
          <p className="text-gray-400 max-w-xs">Your transaction history will appear here once you start receiving payments.</p>
        </div>
      </div>
    </div>
  )
}
