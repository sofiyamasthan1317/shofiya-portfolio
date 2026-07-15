'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useScrolled } from '@/hooks'
import { BACK_TO_TOP_THRESHOLD } from '@/constants'
import { cn } from '@/lib/utils'

export function BackToTop({ className }: { className?: string }) {
  const visible = useScrolled(BACK_TO_TOP_THRESHOLD)

  const scrollToTop = () =>
    window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 8 }}
          transition={{ duration: 0.2 }}
          onClick={scrollToTop}
          aria-label="Back to top"
          className={cn(
            'fixed bottom-6 right-6 z-50 flex size-10 items-center justify-center',
            'rounded-full bg-primary text-primary-foreground shadow-design-md',
            'transition-shadow hover:shadow-design-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
            className
          )}
        >
          <ArrowUp size={16} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
