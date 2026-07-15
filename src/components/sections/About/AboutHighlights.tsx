'use client'

import { useEffect, useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Briefcase, FolderOpen, Code2, Smartphone,
  type LucideIcon,
} from 'lucide-react'
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/animations'
import { cn } from '@/lib/utils'
import type { HighlightItem } from '@/types'

const ICON_MAP: Record<string, LucideIcon> = {
  Briefcase,
  FolderOpen,
  Code2,
  Smartphone,
}

function AnimatedCounter({ value }: { value: string }) {
  const numericValue = parseInt(value.replace(/[^0-9]/g, ''), 10)
  const suffix = value.replace(/[0-9]/g, '')
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  useEffect(() => {
    if (!isInView) return

    let start = 0
    const end = numericValue
    const duration = 1500 // 1.5 seconds
    const stepTime = 16 // 60 FPS
    const steps = duration / stepTime
    const increment = end / steps

    const timer = setInterval(() => {
      start += increment
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, stepTime)

    return () => clearInterval(timer)
  }, [numericValue, isInView])

  return <span ref={ref}>{count}{suffix}</span>
}

interface AboutHighlightsProps {
  highlights: HighlightItem[]
}

export function AboutHighlights({ highlights }: AboutHighlightsProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="grid grid-cols-2 gap-4"
    >
      {highlights.map((item) => {
        const Icon = ICON_MAP[item.icon] ?? Briefcase
        return (
          <motion.div
            key={item.label}
            variants={fadeUp}
            className={cn(
              'group rounded-2xl border border-border bg-card/40 p-5 shadow-design-sm hover:border-primary/20 hover:-translate-y-1 hover:shadow-design-md transition-all duration-300'
            )}
          >
            <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-primary/10 transition-colors duration-300 group-hover:bg-primary/20">
              <Icon size={18} className="text-primary" />
            </div>
            <p className="font-heading text-3xl font-extrabold text-foreground tracking-tight">
              <AnimatedCounter value={item.value} />
            </p>
            <p className="mt-1.5 text-sm font-semibold text-foreground">{item.label}</p>
            <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">{item.description}</p>
          </motion.div>
        )
      })}
    </motion.div>
  )
}
