import { ShieldCheck, Lock, CreditCard, Clock } from 'lucide-react'
import { CtaLink } from '@/components/cta-link'

const features = [
  {
    icon: ShieldCheck,
    title: 'Weryfikacja profili',
    desc: 'Każde konto przechodzi kontrolę naszego zespołu – koniec z fałszywymi profilami',
  },
  {
    icon: Lock,
    title: 'Pełna dyskrecja',
    desc: 'Twoje dane pozostają bezpieczne – nikomu trzeciemu nic nie udostępniamy',
  },
  {
    icon: CreditCard,
    title: 'Bezpieczne płatności',
    desc: 'Połączenia szyfrowane SSL i sprawdzone metody płatności',
  },
  {
    icon: Clock,
    title: 'Moderacja 24/7',
    desc: 'Nasz zespół czuwa nad bezpieczeństwem przez całą dobę',
  },
]

export function SafetySection() {
  return (
    <section className="bg-gradient-to-b from-card/40 to-background py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Twoje <span className="text-primary">bezpieczeństwo</span> to priorytet
          </h2>
          <p className="mx-auto mt-3 max-w-md text-pretty text-muted-foreground">
            Troszczymy się o Twoją prywatność i bezpieczeństwo na każdym etapie
          </p>
        </div>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex flex-col items-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
                <Icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mt-4 text-base font-semibold">{title}</h3>
              <p className="mt-2 max-w-[15rem] text-pretty text-sm leading-relaxed text-muted-foreground">
                {desc}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-12 text-center text-sm font-medium text-primary">
          W 100% bezpiecznie i na zweryfikowanych profilach
        </p>

        <div className="mt-6 flex justify-center">
          <CtaLink size="lg">Rejestruj się bezpiecznie</CtaLink>
        </div>
      </div>
    </section>
  )
}
