"use client"

import { Button } from "@/components/ui/button"
import { Glow } from "@/components/ui/glow"
import { cn } from "@/lib/utils"

interface CTAProps {
  title: string | React.ReactNode
  subtitle?: string
  action: {
    text: string
    href: string
    variant?: "default" | "outline" | "secondary" | "ghost" | "link"
  }
  className?: string
}

export function CTASection({ title, subtitle, action, className }: CTAProps) {
  return (
    <section className={cn("group relative overflow-hidden py-24 sm:py-32", className)}>
      <div className="relative z-10 mx-auto flex max-w-container flex-col items-center gap-6 text-center sm:gap-8">
        <div className="space-y-4">
          <h2 className="text-3xl font-semibold sm:text-5xl animate-appear">
            {title}
          </h2>
          {subtitle && (
            <p className="text-white/60 text-lg md:text-xl animate-appear delay-100">
              {subtitle}
            </p>
          )}
        </div>
        <Button 
          variant={action.variant || "default"} 
          size="lg" 
          className="animate-appear delay-100 bg-[#bef264] hover:bg-[#bef264]/90 text-black font-bold px-8 py-6 rounded-xl text-lg shadow-[0_0_20px_rgba(190,242,100,0.3)]"
          asChild
        >
          <a href={action.href}>{action.text}</a>
        </Button>
      </div>
      <div className="absolute left-0 top-0 h-full w-full translate-y-[-2rem] opacity-60 transition-all duration-700 ease-in-out group-hover:translate-y-[-4rem] group-hover:opacity-100">
        <Glow variant="top" className="animate-appear-zoom delay-300" />
      </div>
    </section>
  )
}
