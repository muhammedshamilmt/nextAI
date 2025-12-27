"use client"

import React, { useState, useRef } from 'react'

export const BentoCard = ({ children, className, title, description }: { children?: React.ReactNode, className?: string, title?: string, description?: string }) => {
  const cardRef = useRef<HTMLDivElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`relative group bg-[#121212] border border-[#262626] rounded-3xl overflow-hidden p-8 flex flex-col transition-all duration-300 hover:border-[#10b981]/30 ${className}`}
      style={{
        '--mouse-x': `${mousePosition.x}px`,
        '--mouse-y': `${mousePosition.y}px`,
      } as any}
    >
      <div className="bento-card-glow" />
      <div className="relative z-10 flex-1">
        {children}
      </div>
      {(title || description) && (
        <div className="relative z-10 mt-6">
          {title && <h3 className="text-xl font-bold text-white mb-2">{title}</h3>}
          {description && <p className="text-white/40 text-[14px] leading-relaxed">{description}</p>}
        </div>
      )}
    </div>
  )
}
