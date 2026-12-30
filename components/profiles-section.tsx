import { MessageCircle, BadgeCheck } from 'lucide-react'
import { CtaLink } from '@/components/cta-link'
import { Carousel, CarouselItem } from '@/components/carousel'

type Profile = {
  name: string
  age: number
  image: string
  looking: string
  badges: { label: string; tone: 'online' | 'verified' | 'new' }[]
  status: { label: string; tone: 'online' | 'soon' }
}

const profiles: Profile[] = [
  {
    name: 'Oliwia',
    age: 47,
    image: '/images/oliwia.webp',
    looking: 'Poważnego związku',
    badges: [
      { label: 'Online', tone: 'online' },
      { label: 'Zweryfikowany', tone: 'verified' },
    ],
    status: { label: 'Online', tone: 'online' },
  },
  {
    name: 'Karolina',
    age: 42,
    image: '/images/karolina.webp',
    looking: 'Randek i nowych znajomości',
    badges: [
      { label: 'Zweryfikowany', tone: 'verified' },
      { label: 'Nowy', tone: 'new' },
    ],
    status: { label: 'Zaraz wracam', tone: 'soon' },
  },
  {
    name: 'Magdalena',
    age: 39,
    image: '/images/magdalena.webp',
    looking: 'Kogoś na stałe',
    badges: [{ label: 'Online', tone: 'online' }],
    status: { label: 'Online', tone: 'online' },
  },
]

function Badge({ label, tone }: Profile['badges'][number]) {
  const tones = {
    online: 'bg-emerald-500/90 text-white',
    verified: 'bg-black/60 text-white backdrop-blur',
    new: 'bg-primary text-primary-foreground',
  } as const
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${tones[tone]}`}
    >
      {tone === 'online' && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
      {tone === 'verified' && <BadgeCheck className="h-3 w-3" />}
      {label}
    </span>
  )
}

function ProfileCard({ profile }: { profile: Profile }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={profile.image || '/placeholder.svg'}
          alt={`Zdjęcie profilowe: ${profile.name}, ${profile.age}`}
          className="h-full w-full object-cover"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {profile.badges.map((b) => (
            <Badge key={b.label} {...b} />
          ))}
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold">
          {profile.name}, {profile.age}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Czego szuka: {profile.looking}
        </p>
        <p className="mt-2 inline-flex items-center gap-1.5 text-sm">
          <span
            className={`h-2 w-2 rounded-full ${profile.status.tone === 'online' ? 'bg-emerald-500' : 'bg-primary'}`}
          />
          {profile.status.label}
        </p>
        <CtaLink className="mt-4 w-full" size="md">
          <MessageCircle className="h-4 w-4" />
          Napisz wiadomość
        </CtaLink>
      </div>
    </article>
  )
}

export function ProfilesSection() {
  return (
    <section className="bg-gradient-to-b from-background to-card/40 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-2xl text-primary">•••</p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
            Poznaj osoby w <span className="text-primary">Twojej okolicy</span>
          </h2>
        </div>

        <div className="mt-12">
          <Carousel>
            {profiles.map((p) => (
              <CarouselItem key={p.name}>
                <ProfileCard profile={p} />
              </CarouselItem>
            ))}
          </Carousel>
        </div>

        <div className="mt-12 flex justify-center">
          <CtaLink variant="ghost" size="lg">
            Zobacz więcej profili
          </CtaLink>
        </div>
      </div>
    </section>
  )
}
