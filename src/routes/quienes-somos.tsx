import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, Brain, CodeXml, ExternalLink, Rocket, Sparkles } from 'lucide-react'
import { buildCanonicalUrl, getSiteOrigin } from '../lib/seo'

export const Route = createFileRoute('/quienes-somos')({
  head: () => {
    const origin = getSiteOrigin()
    const url = buildCanonicalUrl('/quienes-somos')
    return {
      meta: [
        { title: '¿Quiénes somos? — Code IA' },
        {
          name: 'description',
          content:
            'Code IA está liderado por FrancisQ221 y soycriss, combinando criterio humano e inteligencia artificial para crear software gratuito como SpoPlayer.',
        },
        { property: 'og:title', content: '¿Quiénes somos? — Code IA' },
        {
          property: 'og:description',
          content:
            'Code IA está liderado por FrancisQ221 y soycriss, combinando criterio humano e inteligencia artificial para crear software gratuito como SpoPlayer.',
        },
        { property: 'og:url', content: url },
        { property: 'og:image', content: `${origin}/og-image.png` },
      ],
      links: [{ rel: 'canonical', href: url }],
    }
  },
  component: QuienesSomosPage,
})

const TEAM_MEMBERS = [
  {
    nametag: 'FrancisQ221',
    handle: '@FrancisQ221',
    role: 'Creador y dirección del proyecto',
    description:
      'A cargo de la arquitectura, el desarrollo principal y el diseño de producto en SpoPlayer y el ecosistema Code IA.',
    githubUrl: 'https://github.com/FrancisQ221',
    avatarUrl: 'https://avatars.githubusercontent.com/u/259207278?v=4',
    accent: 'cyan',
  },
  {
    nametag: 'soycriss',
    handle: '@soycriss1234',
    role: 'Co-director, pruebas y apoyo clave',
    description:
      'Encargado de mantener la moral alta, acompañar cada compilación y cuidar los detalles importantes del proyecto.',
    githubUrl: 'https://github.com/soycriss1234',
    avatarUrl: 'https://avatars.githubusercontent.com/u/365788780?v=4',
    accent: 'primary',
  },
] as const

const PILLARS = [
  {
    icon: Brain,
    title: 'Humano al volante',
    description: 'Las decisiones de diseño, producto y experiencia las tomamos nosotros.',
  },
  {
    icon: CodeXml,
    title: 'IA en el acelerador',
    description:
      'Trabajamos con herramientas como Antigravity como copiloto para construir más rápido y mejor.',
  },
  {
    icon: Rocket,
    title: 'En producción',
    description: 'Apps reales, gratis y pensadas para quien las usa todos los días.',
  },
] as const

function QuienesSomosPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
      <p className="font-mono text-xs uppercase tracking-widest text-cyan">// Equipo</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">¿Quiénes somos?</h1>

      <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
        Code IA es un proyecto independiente liderado por dos personas:{' '}
        <strong className="font-medium text-foreground">FrancisQ221</strong> y{' '}
        <strong className="font-medium text-foreground">soycriss</strong>. Combinamos experiencia
        humana con inteligencia artificial para construir software gratuito y sin anuncios, empezando
        por SpoPlayer.
      </p>

      {/* Integrantes */}
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {TEAM_MEMBERS.map((member) => (
          <a
            key={member.nametag}
            href={member.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col justify-between rounded-lg border border-border bg-card p-6 shadow-card transition-all hover:border-cyan/50 hover:bg-surface-2 sm:p-7"
          >
            <div className="flex items-start gap-4">
              <img
                src={member.avatarUrl}
                alt={`Avatar de ${member.nametag}`}
                className="h-14 w-14 shrink-0 rounded-full border border-border bg-surface object-cover"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="truncate text-xl font-semibold text-foreground">
                    {member.nametag}
                  </h2>
                  <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-cyan" />
                </div>
                <p className="font-mono text-xs text-cyan">{member.handle}</p>
                <p className="mt-1 text-xs font-medium text-muted-foreground">{member.role}</p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              {member.description}
            </p>
          </a>
        ))}
      </div>

      {/* Copiloto IA */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border/80 bg-surface/70 px-6 py-4">
        <div className="flex items-center gap-3">
          <Sparkles className="h-4 w-4 shrink-0 text-cyan" />
          <p className="text-sm text-muted-foreground">
            <strong className="font-medium text-foreground">Copiloto de ingeniería:</strong>{' '}
            Antigravity en la aceleración de desarrollo, funciones y depuración.
          </p>
        </div>
        <Link
          to="/spoplayer"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-spo transition-opacity hover:opacity-80"
        >
          <span>Ver SpoPlayer</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Filosofía */}
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {PILLARS.map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="rounded-lg border border-border bg-card p-6 shadow-card transition-colors hover:border-cyan/40"
          >
            <Icon className="h-5 w-5 text-cyan" />
            <h3 className="mt-4 text-base font-semibold text-foreground">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
