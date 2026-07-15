import { cn } from '@/lib/utils'

/* ─── SectionContainer ───────────────────────────────────────────────────── */

interface SectionContainerProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType
  spacing?: boolean
}

export function SectionContainer({
  as: Tag = 'section',
  spacing = true,
  className,
  children,
  ...props
}: SectionContainerProps) {
  return (
    <Tag
      className={cn(spacing && 'section-spacing', 'container-section', className)}
      {...props}
    >
      {children}
    </Tag>
  )
}

/* ─── SectionHeading ─────────────────────────────────────────────────────── */

interface SectionHeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: 'h1' | 'h2' | 'h3'
  gradient?: boolean
}

export function SectionHeading({
  as: Tag = 'h2',
  gradient = false,
  className,
  children,
  ...props
}: SectionHeadingProps) {
  return (
    <Tag
      className={cn(
        'text-section-title',
        gradient && 'gradient-text',
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  )
}

/* ─── SectionDescription ─────────────────────────────────────────────────── */

interface SectionDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export function SectionDescription({ className, ...props }: SectionDescriptionProps) {
  return (
    <p
      className={cn('text-body-lg mt-4 max-w-2xl', className)}
      {...props}
    />
  )
}
