'use client'

import { motion } from 'framer-motion'
import { Download, Eye, FileText } from 'lucide-react'
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/animations'
import { SectionHeader } from './SectionHeader'
import { cn } from '@/lib/utils'

interface ResumeSectionProps {
  data: {
    badge: string
    heading: string
    description: string
    downloadUrl: string
    viewUrl: string
  }
}

export function ResumeSection({ data }: ResumeSectionProps) {
  return (
    <section aria-label="Resume" className="py-12">
      <SectionHeader
        badge={data.badge}
        heading={data.heading}
        description={data.description}
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="flex flex-col items-center"
      >
        {/* Resume preview placeholder */}
        <motion.div
          variants={fadeUp}
          className={cn(
            'relative mb-8 w-full max-w-2xl overflow-hidden rounded-xl border border-border bg-muted/30',
            'shadow-design-lg'
          )}
        >
          {/* Preview header */}
          <div className="border-b border-border bg-background p-4">
            <div className="flex items-center gap-2">
              <FileText size={16} className="text-primary" />
              <span className="text-sm font-medium text-foreground">Resume Preview</span>
            </div>
          </div>

          {/* Preview content */}
          <div className="p-8">
            <div className="space-y-6">
              {/* Header section */}
              <div className="text-center">
                <div className="h-8 w-48 mx-auto bg-muted rounded" />
                <div className="mt-2 h-4 w-32 mx-auto bg-muted rounded" />
              </div>

              {/* Content sections */}
              <div className="space-y-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="space-y-2">
                    <div className="h-4 w-24 bg-muted rounded" />
                    <div className="h-3 w-full bg-muted/50 rounded" />
                    <div className="h-3 w-3/4 bg-muted/50 rounded" />
                  </div>
                ))}
              </div>

              {/* Skills section */}
              <div>
                <div className="h-4 w-20 bg-muted rounded mb-3" />
                <div className="flex flex-wrap gap-2">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="h-6 w-16 bg-muted/50 rounded" />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Watermark */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-6xl font-bold text-muted/10 rotate-12">PREVIEW</div>
          </div>
        </motion.div>

        {/* Action buttons */}
        <motion.div
          variants={fadeUp}
          className="flex flex-wrap justify-center gap-4"
        >
          <a
            href={data.downloadUrl}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            aria-label="Download resume"
          >
            <Download size={16} />
            Download Resume (PDF)
          </a>
          <a
            href={data.viewUrl}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-6 py-3 text-sm font-medium text-foreground hover:bg-muted transition-colors"
            aria-label="View resume online"
          >
            <Eye size={16} />
            View Online
          </a>
        </motion.div>

        <motion.p
          variants={fadeUp}
          className="mt-6 text-center text-xs text-muted-foreground"
        >
          Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
        </motion.p>
      </motion.div>
    </section>
  )
}
