import { Radio, MessageCircle, MapPin } from 'lucide-react'
import { Logo } from '@/components/logo'
import { CtaLink } from '@/components/cta-link'
import { AFFILIATE_LINK } from '@/lib/links'

const navItems = [
  { label: 'Teraz online', icon: Radio },
  { label: 'Czat', icon: MessageCircle },
  { label: 'W Twojej okolicy', icon: MapPin },
]

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo />

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map(({ label, icon: Icon }) => (
            <a
              key={label}
              href={AFFILIATE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <Icon className="h-4 w-4" />
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={AFFILIATE_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground sm:inline"
          >
            Zaloguj się
          </a>
          <CtaLink size="sm">Dołącz</CtaLink>
        </div>
      </div>
    </header>
  )
}
