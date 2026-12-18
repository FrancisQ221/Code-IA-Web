import { Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { APP_CATALOG, type AppCatalogItem } from '../data/apps'

interface AppCardsProps {
  items?: readonly AppCatalogItem[]
}

export function AppCards({ items = APP_CATALOG }: AppCardsProps) {
  return (
    <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2">
      {items.map((item) => {
        if (item.status === 'available' && item.to) {
          return (
            <Link
              key={item.id}
              to={item.to}
              className="group relative flex items-center gap-5 bg-card p-6 transition-colors hover:bg-surface-2 sm:p-8"
            >
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-spo/30 bg-surface shadow-card">
                {item.iconSrc && (
                  <img
                    src={item.iconSrc}
                    alt={item.iconAlt ?? item.name}
                    className="h-16 w-16 object-cover"
                  />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="mb-1.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-emerald">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
                  {item.statusLabel}
                </div>
                <h3 className="text-xl font-semibold text-foreground">{item.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
              </div>

              <ArrowRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground" />
            </Link>
          )
        }

        return (
          <div
            key={item.id}
            aria-disabled="true"
            className="relative flex cursor-not-allowed items-center gap-5 overflow-hidden bg-card/80 p-6 opacity-80 sm:p-8"
          >
            <div className="pointer-events-none absolute inset-0 animate-shimmer" />

            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-dashed border-border bg-surface/60">
              <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30 animate-pulse-dot" />
            </div>

            <div className="relative min-w-0 flex-1">
              <div className="mb-1.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full border border-muted-foreground/60" />
                {item.statusLabel}
              </div>
              <h3 className="text-xl font-semibold text-muted-foreground">{item.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground/80">{item.description}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
