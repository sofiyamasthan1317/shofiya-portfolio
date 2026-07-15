'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { Moon, Sun, Monitor } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const themes = [
  { value: 'light', icon: Sun, label: 'Light mode' },
  { value: 'dark', icon: Moon, label: 'Dark mode' },
  { value: 'system', icon: Monitor, label: 'System theme' },
] as const

interface ThemeToggleProps {
  variant?: 'icon' | 'segmented'
  className?: string
}

export function ThemeToggle({ variant = 'icon', className }: ThemeToggleProps) {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  if (!mounted) {
    return <div className={cn('size-8 rounded-lg bg-muted animate-pulse', className)} />
  }

  if (variant === 'segmented') {
    return (
      <div
        role="group"
        aria-label="Theme selector"
        className={cn('flex items-center rounded-lg border border-border bg-muted p-0.5 gap-0.5', className)}
      >
        {themes.map(({ value, icon: Icon, label }) => (
          <button
            key={value}
            onClick={() => setTheme(value)}
            aria-label={label}
            aria-pressed={theme === value}
            className={cn(
              'flex size-7 items-center justify-center rounded-md transition-colors',
              theme === value
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <Icon size={14} />
          </button>
        ))}
      </div>
    )
  }

  // icon variant — cycles light → dark → system
  const cycle: Record<string, string> = { light: 'dark', dark: 'system', system: 'light' }
  const current = theme ?? 'system'
  const CurrentIcon = resolvedTheme === 'dark' ? Moon : Sun

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={`Current theme: ${current}. Click to switch.`}
      onClick={() => setTheme(cycle[current] ?? 'system')}
      className={className}
    >
      <CurrentIcon size={16} />
    </Button>
  )
}
