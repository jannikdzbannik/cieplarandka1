import { UserPlus, Search, Heart } from 'lucide-react'
import { CtaLink } from '@/components/cta-link'

const steps = [
  {
    icon: UserPlus,
    title: 'Zarejestruj się',
    desc: 'Załóż profil w pół minuty – w pełni bezpłatnie i anonimowo',
  },
  {
    icon: Search,
    title: 'Przeglądaj profile',
    desc: 'Odnajdź atrakcyjne osoby w pobliżu – codziennie setki nowych twarzy',
  },
  {
    icon: Heart,
    title: 'Umów spotkanie',
    desc: 'Wyślij wiadomość tej, która przyciągnęła Twoją uwagę, i ustalcie randkę',
  },
]

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="text-center">
        <p className="text-2xl text-primary">•••</p>
        <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
          Jak to <span className="text-primary">działa?</span>
        </h2>
        <p className="mx-auto mt-3 max-w-md text-pretty text-muted-foreground">
          Od poznania kogoś wyjątkowego dzielą Cię zaledwie trzy proste kroki
        </p>
      </div>

      <div className="mt-14 grid gap-10 sm:grid-cols-3">
        {steps.map(({ icon: Icon, title, desc }, i) => (
          <div key={title} className="flex flex-col items-center text-center">
            <div className="relative">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
                <Icon className="h-8 w-8 text-primary" />
              </div>
              <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
            <h3 className="mt-5 text-lg font-semibold">{title}</h3>
            <p className="mt-2 max-w-[15rem] text-pretty text-sm leading-relaxed text-muted-foreground">
              {desc}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <CtaLink size="lg">Rozpocznij teraz – bezpłatnie!</CtaLink>
      </div>
    </section>
  )
}
