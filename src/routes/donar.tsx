import { useEffect, useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight, Coffee, Croissant, Heart, X } from 'lucide-react'
import { PayPalHostedButton } from '../components/PayPalHostedButton'
import { DONATION_OPTIONS, type DonationOption } from '../data/spoplayer'
import { buildCanonicalUrl, getSiteOrigin } from '../lib/seo'

export const Route = createFileRoute('/donar')({
  head: () => {
    const origin = getSiteOrigin()
    const url = buildCanonicalUrl('/donar')
    return {
      meta: [
        { title: 'Donar — Code IA' },
        {
          name: 'description',
          content:
            'Apoya a Code IA para continuar el desarrollo de SpoPlayer y nuevas aplicaciones gratuitas.',
        },
        { property: 'og:title', content: 'Donar — Code IA' },
        {
          property: 'og:description',
          content:
            'Apoya a Code IA para continuar el desarrollo de SpoPlayer y nuevas aplicaciones gratuitas.',
        },
        { property: 'og:url', content: url },
        { property: 'og:image', content: `${origin}/og-image.png` },
      ],
      links: [{ rel: 'canonical', href: url }],
    }
  },
  component: DonarPage,
})

const DONATION_OPTION_ICONS = {
  coffee: Coffee,
  breakfast: Croissant,
  heart: Heart,
} as const

function DonarPage() {
  const [selectedOption, setSelectedOption] = useState<DonationOption | null>(null)

  useEffect(() => {
    if (!selectedOption) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setSelectedOption(null)
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [selectedOption])

  const SelectedIcon = selectedOption ? DONATION_OPTION_ICONS[selectedOption.id] : null

  return (
    <section className="relative overflow-hidden bg-grid">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-80 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-peach/12 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-4 py-16 sm:px-6 md:py-24">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Volver al inicio
        </Link>

        <div className="mt-8 text-center">
          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl border border-peach/40 bg-peach/15 text-peach shadow-card">
            <Heart className="h-6 w-6" />
          </div>

          <p className="mt-6 font-mono text-xs uppercase tracking-widest text-peach">
            // Apoya el proyecto
          </p>

          <h1 className="mx-auto mt-3 max-w-2xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            ¿Te interesa donarnos para continuar el desarrollo de esta y más apps?
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Elige cualquiera de estas opciones que salgan de tu corazón.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {DONATION_OPTIONS.map((option) => {
            const Icon = DONATION_OPTION_ICONS[option.id]
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setSelectedOption(option)}
                className="group flex cursor-pointer flex-col justify-between rounded-lg border border-border bg-card p-6 text-left shadow-card transition-all hover:-translate-y-0.5 hover:border-peach/60 hover:bg-surface-2 sm:p-7"
              >
                <div className="w-full">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-md border border-peach/30 bg-peach/10 text-peach">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-2xl font-bold text-peach">
                      {option.amount ?? 'Libre'}
                    </span>
                  </div>

                  <h2 className="mt-5 text-xl font-semibold text-foreground">{option.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {option.description}
                  </p>
                </div>

                <div className="mt-6 flex w-full items-center justify-between border-t border-border/70 pt-4 font-mono text-xs text-peach">
                  <span>Donar con PayPal</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {selectedOption && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="donation-modal-title"
          onClick={() => setSelectedOption(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-md rounded-lg border border-peach/40 bg-card p-6 shadow-card"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                {SelectedIcon && (
                  <div className="flex h-10 w-10 items-center justify-center rounded-md border border-peach/30 bg-peach/10 text-peach">
                    <SelectedIcon className="h-5 w-5" />
                  </div>
                )}
                <div>
                  <h2
                    id="donation-modal-title"
                    className="text-lg font-semibold text-foreground"
                  >
                    {selectedOption.title}
                  </h2>
                  <p className="font-mono text-sm font-bold text-peach">
                    {selectedOption.amount ? `${selectedOption.amount} USD` : 'Monto libre (USD)'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                aria-label="Cerrar ventana de donación"
                onClick={() => setSelectedOption(null)}
                className="rounded-sm p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-sm text-muted-foreground">{selectedOption.description}</p>

            <div className="mt-5 rounded-md bg-white p-4">
              <PayPalHostedButton hostedButtonId={selectedOption.hostedButtonId} />
            </div>

            <p className="mt-3 text-center text-xs text-muted-foreground">
              Pago seguro procesado directamente por PayPal. Code IA no almacena datos de tu
              tarjeta.
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
