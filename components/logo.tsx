import { cn } from '@/lib/utils'

export function Logo({
  className,
  imgClassName,
  showText = true,
}: {
  className?: string
  imgClassName?: string
  showText?: boolean
}) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <img
        src="/images/logo.png"
        alt="CieplaRandka logo"
        className={cn('h-7 w-7 object-contain', imgClassName)}
      />
      {showText && (
        <span className="text-xl font-bold tracking-tight">
          Ciepla<span className="text-primary">Randka</span>
        </span>
      )}
    </span>
  )
}
