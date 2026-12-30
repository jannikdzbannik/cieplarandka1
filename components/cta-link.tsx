import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { AFFILIATE_LINK } from '@/lib/links'

type Variant = 'primary' | 'outline' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

const variants: Record<Variant, string> = {
  primary:
    'bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20',
  outline:
    'border border-border bg-transparent text-foreground hover:bg-secondary',
  ghost: 'bg-secondary text-foreground hover:bg-secondary/70',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm gap-2',
  md: 'h-11 px-6 text-sm gap-2',
  lg: 'h-14 px-8 text-base gap-2.5',
}

export function CtaLink({
  children,
  variant = 'primary',
  size = 'md',
  className,
}: {
  children: ReactNode
  variant?: Variant
  size?: Size
  className?: string
}) {
  return (
    <a
      href={AFFILIATE_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'inline-flex items-center justify-center rounded-full font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        variants[variant],
        sizes[size],
        className,
      )}
    >
      {children}
    </a>
  )
}
