import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const tagVariants = cva(
  'inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-muted text-muted-foreground hover:bg-muted/80',
        primary: 'bg-primary/10 text-primary hover:bg-primary/20',
        secondary: 'bg-secondary/10 text-secondary hover:bg-secondary/20',
        accent: 'bg-accent/10 text-accent-foreground hover:bg-accent/20',
        outline: 'border border-border text-foreground hover:bg-muted',
        success: 'bg-success/10 text-success',
        warning: 'bg-warning/10 text-warning-foreground',
        error: 'bg-error/10 text-error',
      },
    },
    defaultVariants: { variant: 'default' },
  }
)

interface TagProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof tagVariants> {}

export function Tag({ className, variant, ...props }: TagProps) {
  return <span className={cn(tagVariants({ variant }), className)} {...props} />
}

export { tagVariants }
