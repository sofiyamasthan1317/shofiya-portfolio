'use client'

import { motion } from 'framer-motion'
import { Monitor, Smartphone, LayoutDashboard } from 'lucide-react'
import { fadeUp, staggerContainer } from '@/lib/animations'
import { cn } from '@/lib/utils'
import type { GalleryItem } from '@/types'

interface ProjectGalleryProps {
  gallery: GalleryItem[]
  className?: string
}

export function ProjectGallery({ gallery, className }: ProjectGalleryProps) {
  const getIcon = (type: GalleryItem['type']) => {
    switch (type) {
      case 'desktop':
        return Monitor
      case 'mobile':
        return Smartphone
      case 'dashboard':
        return LayoutDashboard
      default:
        return Monitor
    }
  }

  const getLabel = (type: GalleryItem['type']) => {
    switch (type) {
      case 'desktop':
        return 'Desktop'
      case 'mobile':
        return 'Mobile'
      case 'dashboard':
        return 'Dashboard'
      default:
        return 'Screenshot'
    }
  }

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className={cn('grid grid-cols-1 gap-4 sm:grid-cols-3', className)}
    >
      {gallery.map((item, index) => {
        const Icon = getIcon(item.type)
        const label = getLabel(item.type)

        return (
          <motion.div
            key={index}
            variants={fadeUp}
            custom={index}
            className="group relative overflow-hidden rounded-xl border border-border bg-muted/30"
          >
            {/* Placeholder image area */}
            <div className="aspect-video bg-gradient-to-br from-muted/50 to-muted/30" />

            {/* Overlay with icon and label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 opacity-0 transition-opacity group-hover:opacity-100">
              <div className="flex size-12 items-center justify-center rounded-full bg-primary/10">
                <Icon size={20} className="text-primary" />
              </div>
              <p className="mt-2 text-sm font-medium text-foreground">{label}</p>
              <p className="text-xs text-muted-foreground">{item.alt}</p>
            </div>

            {/* Corner label */}
            <div className="absolute left-3 top-3 rounded-full border border-border bg-background/80 px-2 py-1 text-xs font-medium text-muted-foreground">
              {label}
            </div>
          </motion.div>
        )
      })}
    </motion.div>
  )
}
