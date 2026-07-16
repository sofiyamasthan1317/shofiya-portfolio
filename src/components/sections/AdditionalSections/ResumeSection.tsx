'use client'

import Image from 'next/image'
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
    previewImage: string
  }
}

export function ResumeSection({ data }: ResumeSectionProps) {
  return (
    <section
      id="resume"
      aria-label="Resume"
      className="py-20"
    >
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
        className="mx-auto flex max-w-5xl flex-col items-center"
      >
        {/* Resume Preview */}
        {/* Resume Preview */}
        <motion.a
          variants={fadeUp}
          href={data.viewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'group relative mb-10 block w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-background shadow-design-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl'
          )}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border bg-background px-5 py-4">
            <div className="flex items-center gap-2">
              <FileText size={18} className="text-primary" />
              <span className="font-medium">Resume Preview</span>
            </div>
            <span className="text-xs text-muted-foreground">Click to view full PDF</span>
          </div>

          {/* Resume Image */}
          <div className="relative w-full bg-background">
            <Image
              src={data.previewImage}
              alt="Resume Preview"
              width={2550}
              height={3000}
              priority
              className="h-auto w-full object-contain transition duration-500 group-hover:scale-[1.02]"
            />
          </div>

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/0 transition-all duration-300 group-hover:bg-black/5" />
        </motion.a>

        {/* Buttons */}
        <motion.div
          variants={fadeUp}
          className="flex flex-wrap justify-center gap-4"
        >
          <a
            href={data.downloadUrl}
            download
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-medium text-primary-foreground transition-all duration-300 hover:-translate-y-1 hover:bg-primary/90"
          >
            <Download size={18} />
            Download Resume
          </a>

          <a
            href={data.viewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-6 py-3 font-medium transition-all duration-300 hover:-translate-y-1 hover:bg-muted"
          >
            <Eye size={18} />
            View Full Resume
          </a>
        </motion.div>

        <motion.p
          variants={fadeUp}
          className="mt-6 text-sm text-muted-foreground"
        >
          Last updated:{' '}
          {new Date().toLocaleDateString('en-US', {
            month: 'long',
            year: 'numeric',
          })}
        </motion.p>
      </motion.div>
    </section >
  )
}