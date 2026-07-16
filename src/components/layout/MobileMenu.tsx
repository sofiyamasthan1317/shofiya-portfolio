'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import Link from 'next/link'
import { NAV_ITEMS, SITE_CONFIG } from '@/constants'
import { useBodyScrollLock } from '@/hooks'
import { cn } from '@/lib/utils'
import { ThemeToggle } from '@/components/common/ThemeToggle'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
  activeSection: string
  onNavClick: (sectionId?: string) => void
}

export function MobileMenu({ open, onClose, activeSection, onNavClick }: MobileMenuProps) {
  useBodyScrollLock(open)

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden
            className="fixed inset-0 z-40 bg-background/60 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            key="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 z-50 flex h-full w-72 flex-col bg-background shadow-design-lg"
          >
            {/* Header */}
            <div className="flex items-center justify-end border-b border-border px-6 py-4">
              <button
                onClick={onClose}
                aria-label="Close menu"
                className="flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
              >
                <X size={18} />
              </button>
            </div>

            {/* Nav links */}
            <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-4 py-6">
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item, i) => {
                  const isActive = activeSection === item.sectionId
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 + 0.1 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => {
                          onNavClick(item.sectionId)
                          onClose()
                        }}
                        className={cn(
                          'flex w-full items-center rounded-lg px-4 py-3 text-sm font-medium transition-colors',
                          isActive
                            ? 'bg-primary/10 text-primary'
                            : 'text-text-secondary hover:bg-muted hover:text-foreground'
                        )}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        {item.label}
                      </Link>
                    </motion.li>
                  )
                })}
              </ul>
            </nav>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-border px-6 py-4">
              <ThemeToggle variant="segmented" />
              <a
                href='/documents/Shofiya_M_Resume.pdf'
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Resume
              </a>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
