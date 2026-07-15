'use client'

import { motion } from 'framer-motion'
import {
  Briefcase, MapPin, GraduationCap, Languages,
  Mail, CalendarCheck,
  type LucideIcon,
} from 'lucide-react'
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/animations'
import type { InfoItem } from '@/types'

const ICON_MAP: Record<string, LucideIcon> = {
  Briefcase,
  MapPin,
  GraduationCap,
  Languages,
  Mail,
  CalendarCheck,
}

interface AboutInfoProps {
  info: InfoItem[]
}

export function AboutInfo({ info }: AboutInfoProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="rounded-xl border border-border bg-card p-6 shadow-design-sm"
    >
      <motion.p
        variants={fadeUp}
        className="mb-4 text-xs font-semibold tracking-widest text-muted-foreground uppercase"
      >
        Quick Info
      </motion.p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {info.map((item) => {
          const Icon = ICON_MAP[item.icon] ?? Briefcase
          return (
            <motion.div
              key={item.label}
              variants={fadeUp}
              className="flex items-start gap-3"
            >
              <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md bg-muted">
                <Icon size={13} className="text-muted-foreground" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">{item.label}</p>
                <p className="truncate text-sm font-medium text-foreground">{item.value}</p>
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
