import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { AppCards } from '../components/AppCards'
import { CodeIALogo } from '../components/CodeIALogo'
import { buildCanonicalUrl, getSiteOrigin } from '../lib/seo'

export const Route = createFileRoute('/')({
  head: () => {
    const origin = getSiteOrigin()
    const url = buildCanonicalUrl('/')
    return {
      meta: [
        {
          title: 'Code IA — Tu experiencia al volante, la IA en el acelerador',
        },
        {
          name: 'description',
          content:
            'Creamos aplicaciones gratuitas, rápidas y sin publicidad, diseñadas por personas y potenciadas con IA. Descubre SpoPlayer.',
        },
        {
          property: 'og:title',
          content: 'Code IA — Tu experiencia al volante, la IA en el acelerador',
        },
        {
          property: 'og:description',
          content:
            'Creamos aplicaciones gratuitas, rápidas y sin publicidad, diseñadas por personas y potenciadas con IA. Descubre SpoPlayer.',
        },
        { property: 'og:url', content: url },
        { property: 'og:image', content: `${origin}/og-image.png` },
      ],
      links: [{ rel: 'canonical', href: url }],
    }
  },
  component: HomePage,
})

function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border/70 bg-grid">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl" />
        <div className="pointer-events-none absolute right-1/4 top-1/3 h-56 w-56 rounded-full bg-cyan/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <div className="grid items-center gap-10 md:grid-cols-[auto_1fr] md:gap-12">
            <div className="flex justify-center">
              <CodeIALogo className="mx-auto h-56 w-56 md:h-72 md:w-72" animated />
            </div>

            <div className="animate-fade-up md:border-l md:border-border/70 md:pl-10">
              <div className="mb-6 inline-flex items-center gap-2 rounded-sm border border-border bg-surface/90 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-cyan">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald animate-pulse-dot" />
                Software hecho por personas + IA
              </div>

              <h1 className="flex flex-wrap items-center gap-4 text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                <span>CODE</span>
                <span className="relative inline-flex items-center rounded-md border border-primary/60 bg-surface-2 px-4 py-1 shadow-glow">
                  <span>IA</span>
                  <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-cyan animate-pulse-dot" />
                </span>
              </h1>

              <p className="mt-6 font-mono text-sm uppercase tracking-wider text-foreground sm:text-base">
                <span className="mr-1.5 text-cyan">&rsaquo;</span>
                Tu experiencia al volante, la IA en el acelerador.
              </p>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Creamos aplicaciones gratuitas, rápidas y sin publicidad, diseñadas por dos
                personas y potenciadas con inteligencia artificial.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to="/apps"
                  className="inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:brightness-110"
                >
                  <span>Explorar apps</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  to="/quienes-somos"
                  className="inline-flex items-center rounded-sm border border-border bg-surface/80 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-2"
                >
                  Conocer al equipo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="apps" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="mb-6 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          // Nuestras apps
        </p>
        <AppCards />
      </section>
    </>
  )
}
