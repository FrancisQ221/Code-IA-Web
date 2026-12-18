import { useEffect, useMemo, useRef, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { Search, X } from 'lucide-react'
import { AppCards } from '../components/AppCards'
import { APP_CATALOG } from '../data/apps'
import { buildCanonicalUrl, getSiteOrigin } from '../lib/seo'

interface AppsSearch {
  q?: string
  buscar?: boolean
}

export const Route = createFileRoute('/apps')({
  validateSearch: (search: Record<string, unknown>): AppsSearch => ({
    q: typeof search.q === 'string' ? search.q : undefined,
    buscar: search.buscar === true || search.buscar === 'true' || search.buscar === '1' || undefined,
  }),
  head: () => {
    const origin = getSiteOrigin()
    const url = buildCanonicalUrl('/apps')
    return {
      meta: [
        { title: 'Apps — Code IA' },
        {
          name: 'description',
          content: 'Catálogo de aplicaciones desarrolladas por Code IA, incluyendo SpoPlayer.',
        },
        { property: 'og:title', content: 'Apps — Code IA' },
        {
          property: 'og:description',
          content: 'Catálogo de aplicaciones desarrolladas por Code IA, incluyendo SpoPlayer.',
        },
        { property: 'og:url', content: url },
        { property: 'og:image', content: `${origin}/og-image.png` },
      ],
      links: [{ rel: 'canonical', href: url }],
    }
  },
  component: AppsPage,
})

function normalizeText(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

type StatusFilter = 'all' | 'available' | 'upcoming'

function AppsPage() {
  const { q: initialQuery, buscar } = Route.useSearch()
  const [query, setQuery] = useState(initialQuery ?? '')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (initialQuery !== undefined) {
      setQuery(initialQuery)
    }
  }, [initialQuery])

  useEffect(() => {
    if (buscar) {
      inputRef.current?.focus()
    }
  }, [buscar])

  const filteredApps = useMemo(() => {
    const normalizedQuery = normalizeText(query.trim())

    return APP_CATALOG.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) {
        return false
      }
      if (!normalizedQuery) return true

      const searchable = normalizeText(
        [item.name, item.description, item.statusLabel, ...item.tags].join(' '),
      )
      return searchable.includes(normalizedQuery)
    })
  }, [query, statusFilter])

  const hasFilters = query.trim().length > 0 || statusFilter !== 'all'

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-cyan">// Catálogo</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">Apps</h1>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar por nombre, función o plataforma..."
            aria-label="Buscar aplicaciones"
            className="w-full rounded-sm border border-border bg-card py-2.5 pl-10 pr-9 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Limpiar búsqueda"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-sm p-1 text-muted-foreground hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por estado">
          {(
            [
              { id: 'all', label: 'Todas' },
              { id: 'available', label: 'Disponibles' },
              { id: 'upcoming', label: 'En desarrollo' },
            ] as const
          ).map((option) => {
            const active = statusFilter === option.id
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setStatusFilter(option.id)}
                className={`rounded-sm border px-3 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-muted-foreground hover:bg-surface-2 hover:text-foreground'
                }`}
              >
                {option.label}
              </button>
            )
          })}
        </div>
      </div>

      <p className="mt-6 font-mono text-xs text-muted-foreground">
        // {filteredApps.length} {filteredApps.length === 1 ? 'resultado' : 'resultados'}
      </p>

      <div className="mt-4">
        {filteredApps.length > 0 ? (
          <AppCards items={filteredApps} />
        ) : (
          <div className="rounded-lg border border-border bg-card p-8 text-center">
            <p className="text-sm text-muted-foreground">
              No encontramos aplicaciones que coincidan con &ldquo;{query}&rdquo;.
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setStatusFilter('all')
                }}
                className="mt-4 inline-flex items-center rounded-sm border border-border bg-surface-2 px-4 py-2 font-mono text-xs text-foreground transition-colors hover:border-primary"
              >
                Limpiar filtros
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
