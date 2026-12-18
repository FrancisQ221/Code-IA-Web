import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { Heart, Menu, Search, X } from 'lucide-react'
import { CodeIALogo } from './CodeIALogo'

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="rounded-sm p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground md:hidden"
            aria-label="Menú"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2.5 font-semibold tracking-tight text-foreground"
          >
            <CodeIALogo className="h-8 w-8" animated={false} />
            <span className="text-base">
              Code <span className="text-gradient">IA</span>
            </span>
          </Link>
        </div>

        <nav className="hidden items-center gap-5 md:flex" aria-label="Navegación principal">
          <Link
            to="/donar"
            className="inline-flex items-center gap-1.5 rounded-sm bg-peach px-3 py-1.5 text-xs font-semibold text-peach-foreground shadow-sm transition-all hover:brightness-105"
          >
            <Heart className="h-3.5 w-3.5" />
            <span>Donar</span>
          </Link>

          <Link
            to="/quienes-somos"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground [&.active]:font-medium [&.active]:text-foreground"
          >
            ¿Quiénes somos?
          </Link>
          <Link
            to="/apps"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground [&.active]:font-medium [&.active]:text-foreground"
          >
            Apps
          </Link>
          <Link
            to="/apps"
            search={{ buscar: true }}
            aria-label="Buscar apps"
            className="rounded-sm p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <Search className="h-4 w-4" />
          </Link>
        </nav>

        <Link
          to="/apps"
          search={{ buscar: true }}
          aria-label="Buscar apps"
          className="rounded-sm p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground md:hidden"
        >
          <Search className="h-4 w-4" />
        </Link>
      </div>

      {menuOpen && (
        <div className="border-t border-border/70 bg-surface px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Menú móvil">
            <Link
              to="/donar"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-2 rounded-sm bg-peach px-3 py-2 text-sm font-semibold text-peach-foreground"
            >
              <Heart className="h-4 w-4" />
              <span>Donar</span>
            </Link>
            <Link
              to="/quienes-somos"
              onClick={() => setMenuOpen(false)}
              className="rounded-sm px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground [&.active]:text-foreground"
            >
              ¿Quiénes somos?
            </Link>
            <Link
              to="/apps"
              onClick={() => setMenuOpen(false)}
              className="rounded-sm px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground [&.active]:text-foreground"
            >
              Apps
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
