import { Link } from '@tanstack/react-router'
import { GITHUB_ISSUES_URL, GITHUB_REPO_URL } from '../data/spoplayer'
import { CodeIALogo } from './CodeIALogo'

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 bg-background">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 font-semibold tracking-tight text-foreground"
            >
              <CodeIALogo className="h-7 w-7" animated={false} />
              <span className="text-base">
                Code <span className="text-gradient">IA</span>
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-muted-foreground">
              Tu experiencia al volante, la IA en el acelerador.
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              Explorar
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  to="/spoplayer"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  SpoPlayer
                </Link>
              </li>
              <li>
                <Link
                  to="/apps"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Catálogo de apps
                </Link>
              </li>
              <li>
                <Link
                  to="/quienes-somos"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  ¿Quiénes somos?
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              Comunidad y soporte
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  to="/donar"
                  className="text-peach transition-opacity hover:opacity-80"
                >
                  Apoyar el proyecto
                </Link>
              </li>
              <li>
                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Código en GitHub
                </a>
              </li>
              <li>
                <a
                  href={GITHUB_ISSUES_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Reportar un problema
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border/60 pt-6 font-mono text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Code IA</span>
          <span>Software libre, hecho para durar.</span>
        </div>
      </div>
    </footer>
  )
}
