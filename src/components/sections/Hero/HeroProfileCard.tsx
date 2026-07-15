'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { MapPin, Briefcase, Mail } from 'lucide-react'
import { slideLeft } from '@/lib/animations'
import { cn } from '@/lib/utils'

interface HeroProfileCardProps {
  name: string
  role: string
  experience: string
  location: string
  availability: string
  imageSrc: string
  imageAlt: string
}

interface MetaRowProps {
  icon: React.ElementType
  label: string
}

function MetaRow({ icon: Icon, label }: MetaRowProps) {
  return (
    <div className="flex items-center gap-2.5 text-sm text-text-secondary">
      <Icon size={14} className="shrink-0 text-muted-foreground" />
      <span>{label}</span>
    </div>
  )
}

const CORE_SKILLS = ['React', 'Next.js', 'Node.js', 'MongoDB'] as const

export function HeroProfileCard({
  name,
  role,
  experience,
  location,
  availability,
  imageSrc,
  imageAlt,
}: HeroProfileCardProps) {
  return (
    <motion.div
      variants={slideLeft}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className={cn(
        'relative w-full max-w-sm mx-auto lg:mx-0',
        'rounded-2xl border border-border bg-card p-6',
        'shadow-design-md hover:shadow-design-hover',
        'transition-shadow duration-300'
      )}
    >
      {/* Top accent line */}
      <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      {/* Profile image */}
      <div className="mb-5 flex justify-center">
        <div className="relative size-40 overflow-hidden rounded-2xl border-2 border-border bg-muted shadow-design-sm">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="140px"
            className="object-cover object-top z-10"
            priority
            onError={(e) => {
              ; (e.target as HTMLImageElement).style.display = 'none'
            }}
          />
          {/* Initials fallback */}
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20 z-0">
            <span className="font-heading text-3xl font-bold text-primary/60 select-none">
              {name
                .split(' ')
                .map((n) => n[0])
                .join('')
                .slice(0, 2)
                .toUpperCase()}
            </span>
          </div>
        </div>
      </div>

      {/* Name & role */}
      <div className="mb-4 text-center">
        <h2 className="text-card-title text-foreground">{name}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{role}</p>
      </div>

      {/* Divider */}
      <div className="mb-4 h-px bg-border" />

      {/* Meta info */}
      <div className="flex flex-col gap-2.5">
        <MetaRow icon={MapPin} label={location} />
        <MetaRow icon={Briefcase} label={experience} />
        <MetaRow icon={Mail} label="Available for Hire" />
      </div>

      {/* Divider */}
      <div className="my-4 h-px bg-border" />

      {/* Core skill chips */}
      <div className="mb-4 flex flex-wrap gap-1.5">
        {CORE_SKILLS.map((skill) => (
          <span
            key={skill}
            className="inline-flex items-center rounded-full border border-primary/20 bg-primary/8 px-2.5 py-0.5 text-[10px] font-semibold text-primary"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Status badge */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">Status</span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-3 py-1 text-xs font-medium text-success">
          <span className="size-1.5 rounded-full bg-success animate-pulse" />
          {availability}
        </span>
      </div>
    </motion.div>
  )
}
