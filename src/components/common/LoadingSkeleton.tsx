'use client'

import { cn } from '@/lib/utils'

interface LoadingSkeletonProps {
  className?: string
  variant?: 'card' | 'text' | 'circle' | 'button'
}

export function LoadingSkeleton({ className, variant = 'card' }: LoadingSkeletonProps) {
  const baseClasses = 'animate-pulse bg-muted'

  const variantClasses = {
    card: 'rounded-xl',
    text: 'rounded',
    circle: 'rounded-full',
    button: 'rounded-lg'
  }

  return (
    <div
      className={cn(
        baseClasses,
        variantClasses[variant],
        className
      )}
      aria-label="Loading..."
      role="status"
    />
  )
}

export function CardSkeleton() {
  return (
    <div className="rounded-2xl border border-border bg-card/50 p-6">
      <div className="space-y-4">
        <LoadingSkeleton variant="text" className="h-6 w-3/4" />
        <LoadingSkeleton variant="text" className="h-4 w-1/2" />
        <div className="space-y-2">
          <LoadingSkeleton variant="text" className="h-3 w-full" />
          <LoadingSkeleton variant="text" className="h-3 w-5/6" />
          <LoadingSkeleton variant="text" className="h-3 w-4/6" />
        </div>
        <div className="flex gap-2">
          <LoadingSkeleton variant="button" className="h-8 w-20" />
          <LoadingSkeleton variant="button" className="h-8 w-24" />
        </div>
      </div>
    </div>
  )
}

export function ProjectCardSkeleton() {
  return (
    <div className="rounded-2xl border border-border bg-card/50 p-8">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-12">
        {/* Left side */}
        <div className="flex-1 space-y-6">
          <div className="space-y-3">
            <LoadingSkeleton variant="text" className="h-8 w-3/4" />
            <LoadingSkeleton variant="text" className="h-5 w-1/2" />
            <div className="space-y-2">
              <LoadingSkeleton variant="text" className="h-3 w-full" />
              <LoadingSkeleton variant="text" className="h-3 w-5/6" />
              <LoadingSkeleton variant="text" className="h-3 w-4/6" />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="space-y-2">
                <LoadingSkeleton variant="text" className="h-4 w-16" />
                <LoadingSkeleton variant="text" className="h-3 w-24" />
              </div>
            ))}
          </div>
          
          <div className="flex gap-3">
            <LoadingSkeleton variant="button" className="h-10 w-32" />
            <LoadingSkeleton variant="button" className="h-10 w-28" />
          </div>
        </div>
        
        {/* Right side - Gallery */}
        <div className="flex-1">
          <div className="grid grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <LoadingSkeleton key={i} variant="card" className="aspect-video" />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
