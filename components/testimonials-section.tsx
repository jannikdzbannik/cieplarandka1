import { Star, Quote } from 'lucide-react'
import { CtaLink } from '@/components/cta-link'
import { Carousel, CarouselItem } from '@/components/carousel'

type Review = {
  title: string
  body: string
  avatar: string
  handle: string
  rating: number
}

const reviews: Review[] = [
  {
    title: 'Nie spodziewałem się',
    body: 'Po paru tygodniach korzystania trafiłem na fantastyczną osobę, z którą do dziś spotykam się po zmroku.',
    avatar: '/images/avatar-1.png',
    handle: '@tomek323',
    rating: 5,
  },
  {
    title: 'Warto spróbować',
    body: 'Założyłem konto z ciekawości, bo szczerze mówiąc nie wierzyłem, a teraz nie nadążam z odpowiadaniem na wiadomości.',
    avatar: '/images/avatar-2.png',
    handle: '@piotr_m92',
    rating: 4,
  },
  {
    title: 'Profesjonalny serwis',
    body: 'Zero fejków – to dla mnie najważniejsze.',
    avatar: '/images/avatar-3.png',
    handle: '@marek_krakow',
    rating: 5,
  },
]

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`Ocena ${rating} na 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={
            i < rating
              ? 'h-4 w-4 fill-primary text-primary'
              : 'h-4 w-4 text-muted-foreground/40'
          }
        />
      ))}
    </div>
  )
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="relative rounded-2xl border border-border bg-card p-6">
      <Quote className="absolute right-5 top-5 h-6 w-6 text-primary/30" />
      <h3 className="text-base font-semibold text-primary">{review.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {review.body}
      </p>
      <div className="mt-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={review.avatar || '/placeholder.svg'}
            alt=""
            className="h-9 w-9 rounded-full object-cover"
          />
          <span className="text-sm text-muted-foreground">{review.handle}</span>
        </div>
        <Stars rating={review.rating} />
      </div>
    </article>
  )
}

export function TestimonialsSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          Opinie o nas
        </p>
        <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
          Co mówią <span className="text-primary">członkowie?</span>
        </h2>
      </div>

      <div className="mt-12">
        <Carousel>
          {reviews.map((r) => (
            <CarouselItem key={r.handle}>
              <ReviewCard review={r} />
            </CarouselItem>
          ))}
        </Carousel>
      </div>

      <div className="mt-12 flex justify-center">
        <CtaLink variant="ghost" size="lg">
          Umów randkę już dziś
        </CtaLink>
      </div>
    </section>
  )
}
