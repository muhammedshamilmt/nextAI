"use client"

import React from 'react'
import { MoreVertical } from 'lucide-react'
import { cn } from '@/lib/utils'

interface UsageGaugeProps {
  value: number // 0 to 100
  total: number
  used: number
  label: string
  planName: string
}

export function UsageGauge({ value, total, used, label, planName }: UsageGaugeProps) {
  // Number of dashes for the gauge
  const dashCount = 36
  const activeDashes = Math.round((value / 100) * dashCount)

  return (
    <div className="bg-white dark:bg-[#0f172a] border border-gray-100 dark:border-gray-800 rounded-[2.5rem] p-8 flex flex-col items-center justify-between shadow-sm relative overflow-hidden group h-full">
      {/* Header */}
      <div className="w-full flex justify-between items-start mb-2">
        <div>
          <h3 className="text-xl font-bold dark:text-white">Your usage</h3>
          <p className="text-gray-400 text-sm">Current plan: <span className="text-gray-500 dark:text-gray-400 font-medium">{planName}</span></p>
        </div>
        <button className="text-gray-300 hover:text-gray-500 transition-colors p-1">
          <MoreVertical className="w-5 h-5" />
        </button>
      </div>

      {/* Gauge */}
      <div className="relative flex items-center justify-center py-4 w-full aspect-[4/3]">
        <svg className="w-full h-full transform -rotate-0" viewBox="0 0 200 120">
          <defs>
            <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#6366f1" />
            </linearGradient>
          </defs>
          
          {/* Background Dashes */}
          {[...Array(dashCount)].map((_, i) => {
            const angle = 180 + (i * (180 / (dashCount - 1)))
            const rad = (angle * Math.PI) / 180
            const x1 = 100 + 72 * Math.cos(rad)
            const y1 = 100 + 72 * Math.sin(rad)
            const x2 = 100 + 88 * Math.cos(rad)
            const y2 = 100 + 88 * Math.sin(rad)
            
            const isActive = i < activeDashes
            
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={isActive ? "url(#gaugeGradient)" : "currentColor"}
                className={cn(
                  "transition-all duration-1000 delay-[i*20ms]",
                  isActive ? "" : "text-gray-100 dark:text-gray-800"
                )}
                strokeWidth="4"
                strokeLinecap="round"
              />
            )
          })}
          
          {/* Pointer/Triangle */}
          {(() => {
            const angle = 180 + ((activeDashes - 0.5) * (180 / (dashCount - 1)))
            const rad = (angle * Math.PI) / 180
            const x = 100 + 64 * Math.cos(rad)
            const y = 100 + 64 * Math.sin(rad)
            return (
              <path
                d="M -4 0 L 4 0 L 0 -6 Z"
                fill="currentColor"
                className="text-gray-900 dark:text-white transition-all duration-1000"
                transform={`translate(${x}, ${y}) rotate(${angle + 90})`}
              />
            )
          })()}
        </svg>

        {/* Percentage text in middle */}
        <div className="absolute top-[65%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
          <div className="flex items-baseline justify-center">
            <span className="text-6xl font-bold tracking-tighter dark:text-white leading-none">{value}</span>
            <span className="text-2xl font-normal text-gray-400 ml-1">%</span>
          </div>
        </div>
      </div>

      {/* Used text */}
      <div className="text-center mt-2 mb-8">
        <p className="text-sm font-semibold text-gray-900 dark:text-gray-300">
          {used.toLocaleString()} {label} used of {total.toLocaleString()}
        </p>
      </div>

      {/* Footer Actions */}
      <div className="w-full flex items-center justify-between mt-auto">
        <button className="text-sm font-bold text-gray-900 dark:text-gray-400 hover:text-emerald-500 transition-colors">
          Pricing plans
        </button>
        <button className="bg-white dark:bg-transparent border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white px-10 py-3.5 rounded-full font-bold text-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-all shadow-sm">
          Upgrade
        </button>
      </div>
    </div>
  )
}
