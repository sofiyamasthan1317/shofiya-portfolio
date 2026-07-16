'use client'

import { useState, useCallback, useMemo } from 'react'
import Link from 'next/link'
import { Menu } from 'lucide-react'
import { motion } from 'framer-motion'
import { NAV_ITEMS, NAVBAR_HEIGHT, SITE_CONFIG } from '@/constants'
import { useScrolled, useActiveSection } from '@/hooks'
import { cn } from '@/lib/utils'
import { Button, buttonVariants } from '@/components/ui/button'
import { ThemeToggle } from '@/components/common/ThemeToggle'
import { MobileMenu } from './MobileMenu'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = useScrolled(8)

  const sectionIds = useMemo(
    () => NAV_ITEMS.map((i) => i.sectionId).filter(Boolean) as string[],
    []
  )
  const activeSection = useActiveSection(sectionIds)

  const scrollToSection = useCallback((sectionId?: string) => {
    if (!sectionId) return
    const el = document.getElementById(sectionId)
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY - NAVBAR_HEIGHT
    window.scrollTo({ top, behavior: 'smooth' })
  }, [])

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 w-full transition-all duration-300 border-b',
          scrolled
            ? 'border-border/80 bg-background/70 shadow-design-sm backdrop-blur-md'
            : 'border-transparent bg-transparent'
        )}
      >
        {/* Skip to content — accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
        >
          Skip to content
        </a>

        <nav
          aria-label="Main navigation"
          className={cn(
            "container-section flex items-center justify-between transition-all duration-300",
            scrolled ? "h-14" : "h-20"
          )}
        >
          {/* Logo */}
          <Link
            href="/"
            aria-label={`${SITE_CONFIG.name} — home`}
            className="font-heading text-lg font-extrabold tracking-tight gradient-text transition-opacity hover:opacity-85"
          >
            {SITE_CONFIG.name}
          </Link>

          {/* Desktop nav */}
          <ul className="hidden items-center gap-1 md:flex" role="list">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.sectionId
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={(e) => {
                      if (item.sectionId) {
                        e.preventDefault()
                        scrollToSection(item.sectionId)
                      }
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'relative px-4 py-2 text-sm font-medium transition-colors duration-200',
                      isActive ? 'text-primary' : 'text-text-secondary hover:text-foreground'
                    )}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-primary to-secondary"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>

          {/* Desktop actions */}
          <div className="hidden items-center gap-2 md:flex">
            <ThemeToggle />
            <a
              href='/documents/Shofiya_M_Resume.pdf'
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ size: 'sm' }), 'ml-1')}
            >
              Resume
            </a>
          </div>

          {/* Mobile hamburger */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={18} />
            </Button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        activeSection={activeSection}
        onNavClick={scrollToSection}
      />
    </>
  )
}
