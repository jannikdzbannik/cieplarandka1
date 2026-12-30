import { Heart, ShieldCheck, EyeOff } from 'lucide-react'
import { CtaLink } from '@/components/cta-link'
import { Logo } from '@/components/logo'

const perks = [
  { icon: Heart, label: 'Całkowicie bezpłatne' },
  { icon: ShieldCheck, label: 'Bezpieczne' },
  { icon: EyeOff, label: 'Z pełną dyskrecją' },
]

export function FinalCta() {
  return (
    <section className="relative overflow-hidden">
      <img
        src="/images/cta.webp"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-background/85" />

      <div className="relative mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <h2 className="text-balance text-3xl font-extrabold sm:text-5xl">
          Na co jeszcze <span className="text-primary">czekasz?</span>
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-pretty leading-relaxed text-muted-foreground">
          Wgraj się do naszej społeczności już dziś i spotkaj się z kimś w
          pobliżu!
        </p>

        <div className="mt-8 flex justify-center">
          <CtaLink size="lg">
            <Heart className="h-5 w-5" />
            Zarejestruj się za darmo
          </CtaLink>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {perks.map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground"
            >
              <Icon className="h-4 w-4 text-primary" />
              {label}
            </span>
          ))}
        </div>

        <div className="mt-14 border-t border-border pt-8">
          <div className="flex justify-center">
            <Logo />
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            © {new Date().getFullYear()} MokryNumerek. Wszelkie prawa zastrzeżone.
          </p>
        </div>
      </div>
    </section>
  )
}
