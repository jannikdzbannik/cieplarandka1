import { Heart } from 'lucide-react'
import { CtaLink } from '@/components/cta-link'

export function HeroSection() {
  return (
    <section className="relative min-h-[640px] overflow-hidden">
      <img
        src="/images/hero.webp"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-right"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/70" />

      <div className="relative mx-auto flex min-h-[640px] max-w-6xl flex-col justify-center px-4 pt-24 pb-16 sm:px-6">
        <div className="max-w-xl">
          <h1 className="text-balance text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl">
            Poznaj kogoś
            <br />
            <span className="text-primary">wyjątkowego dziś!</span>
          </h1>
          <p className="mt-5 max-w-md text-pretty leading-relaxed text-muted-foreground">
            Wgraj się do tysięcy osób, które szukają pikantnych spotkań bez
            żadnych zobowiązań. Załóż konto i dziś poznaj kogoś naprawdę
            wyjątkowego!
          </p>
          <div className="mt-8">
            <CtaLink size="lg">
              <Heart className="h-5 w-5" />
              Zarejestruj się za darmo
            </CtaLink>
          </div>
        </div>
      </div>
    </section>
  )
}
