import { createRootRoute, HeadContent, Link, Outlet } from '@tanstack/react-router'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { getSiteOrigin } from '../lib/seo'

export const Route = createRootRoute({
  head: () => {
    const origin = getSiteOrigin()
    return {
      meta: [
        {
          title: 'Code IA — Tu experiencia al volante, la IA en el acelerador',
        },
        {
          name: 'description',
          content:
            'Aplicaciones gratuitas y sin publicidad creadas por FrancisQ221 y soycriss junto con inteligencia artificial. Descubre SpoPlayer y nuestras próximas apps.',
        },
      ],
      scripts: [
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Code IA',
            url: origin,
            logo: `${origin}/favicon.svg`,
            sameAs: [
              'https://github.com/FrancisQ221',
              'https://github.com/soycriss1234',
              'https://github.com/FrancisQ221/SpoPlayer',
            ],
          }),
        },
      ],
    }
  },
  component: RootLayout,
  notFoundComponent: NotFoundPage,
})

function RootLayout() {
  return (
    <>
      <HeadContent />
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <SiteHeader />
        <main className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </>
  )
}

function NotFoundPage() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-4 py-24 sm:px-6">
      <p className="font-mono text-xs uppercase tracking-widest text-cyan">// 404</p>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Página no encontrada</h1>
      <p className="text-muted-foreground">La ruta que buscas no existe o fue movida.</p>
      <Link
        to="/"
        className="mt-2 inline-flex items-center rounded-sm border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-2"
      >
        Volver al inicio
      </Link>
    </section>
  )
}
