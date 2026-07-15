'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Calendar, ShieldCheck } from 'lucide-react'
import { fadeUp } from '@/lib/animations'
import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'
import type { Project } from '@/types'

function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  )
}

interface ProjectCardProps {
  project: Project
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  // Generate different gradient backgrounds based on index for variety when screenshots are missing
  const gradientStyles = [
    'from-indigo-600/20 via-purple-600/10 to-transparent',
    'from-cyan-600/20 via-blue-600/10 to-transparent',
    'from-emerald-600/20 via-teal-600/10 to-transparent',
  ][index % 3]

  const textGradient = [
    'from-indigo-400 to-purple-400',
    'from-cyan-400 to-blue-400',
    'from-emerald-400 to-teal-400',
  ][index % 3]

  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
      className={cn(
        'group relative flex flex-col rounded-2xl border border-border bg-card',
        'shadow-design-md hover:shadow-design-hover',
        'hover:border-primary/25 transition-all duration-300',
        'overflow-hidden h-full'
      )}
    >
      {/* Glow Effect Backing */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-primary via-secondary to-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Top Banner (Gradient Illustration fallback for missing images) */}
      <div className={cn('relative flex h-40 sm:h-48 w-full items-center justify-center bg-gradient-to-br border-b border-border/80 overflow-hidden', gradientStyles)}>
        {/* Decorative Grid Overlays */}
        <div className="hero-grid-bg absolute inset-0 opacity-15" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-card to-card opacity-30" />
        
        {/* Floating Accent Circle */}
        <div className="absolute -top-12 -left-12 size-32 rounded-full bg-primary/20 blur-2xl group-hover:scale-110 transition-transform duration-500" />
        
        <div className="relative z-10 text-center px-4">
          <span className={cn('font-heading text-3xl font-extrabold tracking-wider bg-gradient-to-r bg-clip-text text-transparent uppercase', textGradient)}>
            {project.title}
          </span>
          <p className="mt-2 text-xs font-medium text-muted-foreground max-w-[240px] mx-auto">
            {project.tagline}
          </p>
        </div>

        {/* Project Status Badge */}
        <span className="absolute top-4 right-4 inline-flex items-center gap-1 rounded-full border border-border bg-background/90 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-foreground backdrop-blur-sm shadow-sm">
          <span className="size-1.5 rounded-full bg-success animate-pulse" />
          {project.status}
        </span>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-6">
        {/* Title & Category */}
        <div className="mb-3">
          <span className="text-[10px] font-semibold text-primary uppercase tracking-widest">{project.category}</span>
          <h3 className="text-xl font-bold tracking-tight text-foreground mt-0.5">{project.title}</h3>
        </div>

        {/* Description */}
        <p className="text-sm leading-relaxed text-muted-foreground mb-5 flex-1">
          {project.description}
        </p>

        {/* Statistics & Highlights */}
        <div className="mb-5 grid grid-cols-2 gap-3 border-y border-border/60 py-3 text-xs">
          <div className="flex items-center gap-2 text-text-secondary">
            <Calendar size={14} className="text-muted-foreground" />
            <span>{project.duration}</span>
          </div>
          <div className="flex items-center gap-2 text-text-secondary">
            <ShieldCheck size={14} className="text-muted-foreground" />
            <span>{project.role}</span>
          </div>
        </div>

        {/* Tech Stack Chips */}
        <div className="mb-6">
          <h4 className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest mb-2.5">Technologies</h4>
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 6).map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center rounded-lg border border-border/80 bg-muted/30 px-2.5 py-0.5 text-[10px] font-medium text-text-secondary"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 6 && (
              <span className="inline-flex items-center rounded-lg border border-border/80 bg-muted/40 px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                +{project.technologies.length - 6} more
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: 'outline', size: 'sm' }),
                'flex-1 gap-2 text-xs font-semibold'
              )}
            >
              <GithubIcon size={14} />
              GitHub
            </a>
          )}
          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: 'sm' }),
                'flex-1 gap-2 text-xs font-semibold'
              )}
            >
              <ExternalLink size={14} />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}
