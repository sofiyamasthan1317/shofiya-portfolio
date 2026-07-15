import { cn } from '@/lib/utils'

interface DividerProps {
  label?: string
  className?: string
  orientation?: 'horizontal' | 'vertical'
  variant?: 'solid' | 'dashed' | 'gradient'
}

export function Divider({
  label,
  className,
  orientation = 'horizontal',
  variant = 'solid',
}: DividerProps) {
  const lineClass = cn(
    'shrink-0 bg-border',
    variant === 'dashed' && 'border-t border-dashed border-border bg-transparent',
    variant === 'gradient' &&
      'bg-gradient-to-r from-transparent via-border to-transparent',
    orientation === 'horizontal' ? 'h-px w-full' : 'w-px self-stretch'
  )

  if (label) {
    return (
      <div className={cn('flex items-center gap-4', className)}>
        <div className={lineClass} />
        <span className="shrink-0 text-xs text-muted-foreground">{label}</span>
        <div className={lineClass} />
      </div>
    )
  }

  return <div role="separator" className={cn(lineClass, className)} />
}
