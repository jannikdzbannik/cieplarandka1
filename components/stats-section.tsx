import { Users, TrendingUp, Clock, Check } from 'lucide-react'
import { CtaLink } from '@/components/cta-link'

const stats = [
  { icon: Users, label: 'Teraz online', value: '1255', sub: 'aktywnych użytkowników' },
  { icon: TrendingUp, label: 'Nowi członkowie', value: '+23', sub: 'w ostatniej godzinie' },
  { icon: Clock, label: 'Ostatnia aktywność', value: 'Karolina, 42', sub: 'przed chwilą' },
]

const perks = [
  '100% bezpłatna rejestracja',
  'Prywatność chroniona',
  'Setki par każdego tygodnia',
]

export function StatsSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map(({ icon: Icon, label, value, sub }) => (
          <div
            key={label}
            className="rounded-2xl border border-border bg-card p-6 text-center"
          >
            <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-primary">
              <Icon className="h-4 w-4" />
              {label}
            </p>
            <p className="mt-3 text-2xl font-bold">{value}</p>
            <p className="mt-1 text-sm text-muted-foreground">{sub}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
        {perks.map((perk) => (
          <span
            key={perk}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20">
              <Check className="h-3 w-3 text-emerald-500" />
            </span>
            {perk}
          </span>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <CtaLink size="lg">Poznaj kogoś do zabawy</CtaLink>
      </div>
    </section>
  )
}
