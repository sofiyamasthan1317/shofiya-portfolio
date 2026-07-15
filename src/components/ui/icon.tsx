import type { LucideIcon, LucideProps } from 'lucide-react'
import { cn } from '@/lib/utils'

interface IconProps extends LucideProps {
  icon: LucideIcon
  label?: string
}

export function Icon({ icon: LucideIconComponent, label, className, ...props }: IconProps) {
  return (
    <LucideIconComponent
      aria-label={label}
      aria-hidden={!label}
      className={cn('shrink-0', className)}
      {...props}
    />
  )
}
