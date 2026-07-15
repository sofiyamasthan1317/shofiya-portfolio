'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Building2, MapPin, Calendar, ExternalLink,
  ChevronDown, ChevronUp, CheckCircle2, Zap,
  Layers, Users, ArrowRight, X, ChevronLeft, ChevronRight
} from 'lucide-react'
import { fadeUp } from '@/lib/animations'
import { cn } from '@/lib/utils'
import type { ExperienceItem, ExperienceProject } from '@/types'

/* ─── Screenshot Lightbox ─────────────────────────────────────────────── */
function Lightbox({
  images,
  initialIndex,
  onClose,
}: {
  images: string[]
  initialIndex: number
  onClose: () => void
}) {
  const [current, setCurrent] = useState(initialIndex)

  const prev = () => setCurrent((i) => (i - 1 + images.length) % images.length)
  const next = () => setCurrent((i) => (i + 1) % images.length)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.92, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute -top-3 -right-3 z-10 flex size-8 items-center justify-center rounded-full bg-background border border-border text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Close lightbox"
        >
          <X size={16} />
        </button>

        {/* Image */}
        <div className="relative w-full rounded-xl overflow-hidden bg-card border border-border shadow-design-lg" style={{ height: '70vh' }}>
          <Image
            src={images[current]}
            alt={`Screenshot ${current + 1}`}
            fill
            className="object-contain"
            sizes="(max-width: 1280px) 100vw, 1280px"
          />
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4">
          <button
            onClick={prev}
            className="flex size-9 items-center justify-center rounded-full border border-border bg-background text-foreground hover:bg-muted transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft size={18} />
          </button>
          <span className="text-sm text-muted-foreground">
            {current + 1} / {images.length}
          </span>
          <button
            onClick={next}
            className="flex size-9 items-center justify-center rounded-full border border-border bg-background text-foreground hover:bg-muted transition-colors"
            aria-label="Next image"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ─── Project Card ───────────────────────────────────────────────────── */
function ProjectCard({ project }: { project: ExperienceProject }) {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const [expanded, setExpanded] = useState(false)

  const openLightbox = (index: number) => {
    setLightboxIndex(index)
    setLightboxOpen(true)
  }

  return (
    <>
      <div className="rounded-xl border border-border bg-background/60 overflow-hidden shadow-design-sm">
        {/* Project header */}
        <div className="px-5 pt-5 pb-4 border-b border-border/60 flex items-start justify-between gap-3 flex-wrap">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Layers size={14} className="text-primary" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary">{project.role}</span>
            </div>
            <h5 className="font-semibold text-foreground">{project.fullName}</h5>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{project.description}</p>
          </div>
        </div>

        {/* Screenshots grid */}
        {project.screenshots.length > 0 && (
          <div className="p-4">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-3">Screenshots</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {project.screenshots.slice(0, 4).map((src, i) => (
                <button
                  key={i}
                  onClick={() => openLightbox(i)}
                  className="group relative aspect-video rounded-lg overflow-hidden border border-border hover:border-primary/40 transition-colors"
                  aria-label={`View screenshot ${i + 1}`}
                >
                  <Image
                    src={src}
                    alt={`${project.name} screenshot ${i + 1}`}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, 25vw"
                  />
                  {i === 3 && project.screenshots.length > 4 && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/60 text-white text-sm font-semibold">
                      +{project.screenshots.length - 4} more
                    </div>
                  )}
                </button>
              ))}
            </div>
            {project.screenshots.length > 4 && (
              <button
                onClick={() => openLightbox(0)}
                className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline underline-offset-4"
              >
                View all {project.screenshots.length} screenshots <ArrowRight size={12} />
              </button>
            )}
          </div>
        )}

        {/* Expandable details */}
        <div className="px-4 pb-4">
          <button
            onClick={() => setExpanded(!expanded)}
            className="w-full flex items-center justify-between text-xs font-medium text-muted-foreground hover:text-foreground transition-colors py-2 border-t border-border/60"
          >
            <span>{expanded ? 'Hide details' : 'Show my contribution & tech'}</span>
            {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <div className="space-y-4 pt-3">
                  {/* Contribution */}
                  <div className="rounded-lg border border-primary/20 bg-primary/5 p-3">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1.5">My Contribution</p>
                    <p className="text-xs leading-relaxed text-foreground">{project.contribution}</p>
                  </div>

                  {/* Responsibilities */}
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2">Responsibilities</p>
                    <ul className="space-y-1.5">
                      {project.responsibilities.map((r, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
                          <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary/60" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2">Technologies</p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((t) => (
                        <span
                          key={t}
                          className="inline-flex items-center rounded-full border border-border bg-muted/50 px-2.5 py-0.5 text-[10px] font-medium text-foreground"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <Lightbox
            images={project.screenshots}
            initialIndex={lightboxIndex}
            onClose={() => setLightboxOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  )
}

/* ─── Main Experience Card ───────────────────────────────────────────── */
interface ExperienceCardProps {
  item: ExperienceItem
  isLast?: boolean
}

export function ExperienceCard({ item, isLast = false }: ExperienceCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <motion.div
      variants={fadeUp}
      className={cn(
        'relative rounded-2xl border border-border bg-card/50',
        'shadow-design-sm hover:shadow-design-md transition-shadow duration-200'
      )}
    >
      {/* Current job badge */}
      {item.current && (
        <div className="absolute -top-2.5 left-6 inline-flex items-center gap-1.5 rounded-full border border-success/30 bg-success/10 px-3 py-1 text-xs font-semibold text-success">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-success" />
          </span>
          Current Role
        </div>
      )}

      <div className="p-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between mb-5">
          <div className="flex items-start gap-4">
            {/* Company icon */}
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-border bg-background shadow-design-sm">
              <Building2 size={20} className="text-primary" />
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-bold text-foreground leading-tight">{item.role}</h3>
              <div className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                <span className="font-medium text-foreground/80">{item.company}</span>
                <span className="text-xs opacity-50">•</span>
                <span className="capitalize">{item.type}</span>
              </div>
              <div className="mt-2.5 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Calendar size={12} className="shrink-0" />
                  {item.startDate} – {item.endDate}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin size={12} className="shrink-0" />
                  {item.location}
                </span>
              </div>
            </div>
          </div>

          {item.companyUrl && (
            <a
              href={item.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 self-start rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted transition-colors shrink-0"
              aria-label={`Visit ${item.company} website`}
            >
              <ExternalLink size={12} />
              Website
            </a>
          )}
        </div>

        {/* Summary */}
        <p className="text-sm leading-relaxed text-muted-foreground border-l-2 border-primary/30 pl-4">{item.summary}</p>

        {/* Tech stack always visible */}
        <div className="mt-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2.5">Tech Stack</p>
          <div className="flex flex-wrap gap-1.5">
            {item.tech.map((t) => (
              <span
                key={t}
                className="inline-flex items-center rounded-full border border-border bg-muted/40 px-2.5 py-0.5 text-[10px] font-semibold text-foreground"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Expandable section */}
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="mt-6 space-y-6 border-t border-border pt-6">
                {/* Responsibilities */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Zap size={14} className="text-primary" />
                    <h4 className="text-sm font-semibold text-foreground">Responsibilities</h4>
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {item.responsibilities.map((r, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Key Achievements */}
                {item.achievements.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <CheckCircle2 size={14} className="text-success" />
                      <h4 className="text-sm font-semibold text-foreground">Key Achievements</h4>
                    </div>
                    <ul className="space-y-2">
                      {item.achievements.map((a, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                          <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-success" />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Projects */}
                {item.projects && item.projects.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Users size={14} className="text-secondary" />
                      <h4 className="text-sm font-semibold text-foreground">Projects Worked On</h4>
                      <span className="ml-auto rounded-full bg-secondary/10 px-2 py-0.5 text-[10px] font-bold text-secondary">
                        {item.projects.length} projects
                      </span>
                    </div>
                    <div className="space-y-4">
                      {item.projects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Expand/collapse button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-background py-2.5 text-sm font-medium text-foreground hover:bg-muted hover:border-primary/25 transition-all duration-200"
          aria-expanded={isExpanded}
          aria-label={isExpanded ? 'Show less details' : 'Show more details'}
        >
          {isExpanded ? (
            <>
              <ChevronUp size={16} />
              Show Less
            </>
          ) : (
            <>
              <ChevronDown size={16} />
              Show Full Details & Projects
            </>
          )}
        </button>
      </div>
    </motion.div>
  )
}
