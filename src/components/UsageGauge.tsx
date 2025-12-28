"use client"

import React from 'react'

interface UsageGaugeProps {
  value: number // 0 to 100
  total: number
  used: number
  label: string
  planName: string
}

export function UsageGauge({ value, total, used, label, planName }: UsageGaugeProps) {
  const radius = 80
  const circumference = Math.PI * radius
  const strokeDasharray = `${circumference} ${circumference}`
  const strokeDashoffset = circumference - (value / 100) * circumference

  // Number of dashes for the gauge
  const dashCount = 30
  const activeDashes = Math.round((value / 100) * dashCount)

  return (
    <div className="bg-white dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 rounded-[2rem] p-8 flex flex-col items-center justify-between shadow-sm relative overflow-hidden group">
      <div className="w-full flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-normal dark:text-white">Your usage</h3>
          <p className="text-gray-400 text-xs">Current plan: <span className="text-gray-500 dark:text-gray-300">{planName}</span></p>
        </div>
        <button className="text-gray-300 hover:text-gray-500 transition-colors">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" /></svg>
        </button>
      </div>

      <div className="relative flex items-center justify-center py-6 w-full">
        <svg className="w-56 h-32 transform -rotate-0" viewBox="0 0 200 110">
          {/* Background Dashes */}
          {[...Array(dashCount)].map((_, i) => {
            const angle = 180 + (i * (180 / (dashCount - 1)))
            const rad = (angle * Math.PI) / 180
            const x1 = 100 + 75 * Math.cos(rad)
            const y1 = 100 + 75 * Math.sin(rad)
            const x2 = 100 + 90 * Math.cos(rad)
            const y2 = 100 + 90 * Math.sin(rad)
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={i < activeDashes ? '#3b82f6' : '#f1f5f9'}
                className={i < activeDashes ? 'dark:stroke-blue-500' : 'dark:stroke-gray-800'}
                strokeWidth="4"
                strokeLinecap="round"
              />
            )
          })}
          
          {/* Pointer/Triangle */}
          {(() => {
            const angle = 180 + ((activeDashes - 0.5) * (180 / (dashCount - 1)))
            const rad = (angle * Math.PI) / 180
            const x = 100 + 70 * Math.cos(rad)
            const y = 100 + 70 * Math.sin(rad)
            return (
              <path
                d="M -4 0 L 4 0 L 0 -6 Z"
                fill="#1e293b"
                className="dark:fill-white"
                transform={`translate(${x}, ${y}) rotate(${angle + 90})`}
              />
            )
          })()}
        </svg>

        <div className="absolute top-[65%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
          <div className="flex items-baseline justify-center">
            <span className="text-5xl font-semibold dark:text-white leading-none">{value}</span>
            <span className="text-2xl font-normal text-gray-400 ml-1">%</span>
          </div>
        </div>
      </div>

      <div className="text-center mt-2 mb-8">
        <p className="text-sm font-normal text-[#1e293b] dark:text-gray-300">
          {used} {label} used of {total}
        </p>
      </div>

      <div className="w-full flex items-center justify-between mt-auto">
        <button className="text-sm font-semibold text-gray-900 dark:text-white hover:opacity-70 transition-opacity px-4">
          Pricing plans
        </button>
        <button className="bg-white dark:bg-transparent border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white px-8 py-3 rounded-full font-semibold text-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-all shadow-sm">
          Upgrade
        </button>
      </div>
    </div>
  )
}
