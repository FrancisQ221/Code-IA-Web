import { useEffect, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import {
  ChartColumn,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Gamepad2,
  GitFork,
  Maximize2,
  MicVocal,
  Monitor,
  PictureInPicture2,
  Radio,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Star,
  Tag,
  Terminal,
  Timer,
  X,
} from 'lucide-react'
import {
  DEFAULT_RELEASES,
  DEFAULT_RELEASE_NOTES,
  FAQ_ITEMS,
  GITHUB_API_RELEASES_URL,
  GITHUB_API_REPO_URL,
  GITHUB_RELEASES_LATEST_URL,
  GITHUB_REPO_URL,
  KEYBOARD_SHORTCUTS,
  parseGitHubReleaseNotes,
  QUICK_STEPS,
  SCREENSHOT_TABS,
  SPOPLAYER_FEATURES,
  type ParsedReleaseNotes,
  type ReleaseDownloads,
} from '../data/spoplayer'
import { buildCanonicalUrl, getSiteOrigin } from '../lib/seo'

export const Route = createFileRoute('/spoplayer')({
  head: () => {
    const origin = getSiteOrigin()
    const url = buildCanonicalUrl('/spoplayer')
    const image = `${origin}/images/spoplayer-inicio.jpg`
    return {
      meta: [
        { title: 'SpoPlayer — Reproductor de música gratis para PC y Mac | Code IA' },
        {
          name: 'description',
          content:
            'SpoPlayer es un reproductor de música de escritorio completamente gratis, sin anuncios ni suscripciones, con Modo Zen, letras karaoke, ecualizador de 5 bandas y MiniPlayer flotante para Windows, macOS y Linux.',
        },
        {
          property: 'og:title',
          content: 'SpoPlayer — Reproductor de música gratis para PC y Mac | Code IA',
        },
        {
          property: 'og:description',
          content:
            'SpoPlayer es un reproductor de música de escritorio completamente gratis, sin anuncios ni suscripciones, con Modo Zen, letras karaoke, ecualizador de 5 bandas y MiniPlayer flotante.',
        },
        { property: 'og:url', content: url },
        { property: 'og:image', content: image },
        { name: 'twitter:image', content: image },
      ],
      links: [{ rel: 'canonical', href: url }],
      scripts: [
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'SpoPlayer',
            applicationCategory: 'MultimediaApplication',
            applicationSubCategory: 'MusicPlayer',
            operatingSystem: 'Windows 10, Windows 11, macOS, Linux',
            softwareVersion: DEFAULT_RELEASES.version.replace(/^v/, ''),
            url,
            downloadUrl: GITHUB_RELEASES_LATEST_URL,
            installUrl: url,
            screenshot: image,
            license: 'https://opensource.org/licenses/MIT',
            isAccessibleForFree: true,
            description:
              'Reproductor de música de escritorio completamente gratis, sin anuncios ni suscripciones, con letras sincronizadas estilo karaoke, Modo Zen, ecualizador gráfico de 5 bandas y MiniPlayer flotante.',
            author: {
              '@type': 'Organization',
              name: 'Code IA',
              url: origin,
            },
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
            },
          }),
        },
      ],
    }
  },
  component: SpoPlayerPage,
})

const FEATURE_ICONS = {
  zen: MicVocal,
  eq: SlidersHorizontal,
  mini: PictureInPicture2,
  lastfm: Radio,
  discord: Gamepad2,
  timer: Timer,
  capsule: ChartColumn,
} as const

interface GitHubAsset {
  name: string
  browser_download_url: string
}

interface GitHubRelease {
  tag_name: string
  body?: string | null
  assets?: GitHubAsset[]
}

type DetectedOs = 'windows' | 'macos' | 'linux'

function detectVisitorOs(): DetectedOs {
  if (typeof navigator === 'undefined') return 'windows'
  const ua = navigator.userAgent.toLowerCase()
  if (ua.includes('mac')) return 'macos'
  if (ua.includes('linux') && !ua.includes('android')) return 'linux'
  return 'windows'
}

function getPrimaryDownload(os: DetectedOs, downloads: ReleaseDownloads) {
  if (os === 'macos') {
    return { label: 'Descargar para macOS', platform: 'macOS', href: downloads.macArm64 }
  }
  if (os === 'linux') {
    return { label: 'Descargar para Linux', platform: 'Linux', href: downloads.linuxAppImage }
  }
  return { label: 'Descargar para Windows', platform: 'Windows', href: downloads.windowsExe }
}

function resolveDownloadsFromRelease(
  release: GitHubRelease | undefined,
  fallback: ReleaseDownloads,
): ReleaseDownloads {
  if (!release?.assets?.length) return fallback

  const findAsset = (matcher: (name: string) => boolean) =>
    release.assets?.find((a) => matcher(a.name.toLowerCase()))?.browser_download_url

  return {
    version: release.tag_name || fallback.version,
    windowsExe: findAsset((n) => n.endsWith('.exe')) ?? fallback.windowsExe,
    macArm64: findAsset((n) => n.includes('arm64') && n.endsWith('.dmg')) ?? fallback.macArm64,
    macX64: findAsset((n) => n.includes('x64') && n.endsWith('.dmg')) ?? fallback.macX64,
    linuxAppImage: findAsset((n) => n.endsWith('.appimage')) ?? fallback.linuxAppImage,
    linuxDeb: findAsset((n) => n.endsWith('.deb')) ?? fallback.linuxDeb,
  }
}

function GithubMark({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 1.27a11 11 0 0 0-3.48 21.46c.55.09.73-.24.73-.53v-1.85c-3.03.66-3.67-1.45-3.67-1.45-.5-1.26-1.21-1.6-1.21-1.6-.99-.68.07-.66.07-.66 1.09.08 1.67 1.12 1.67 1.12.97 1.66 2.54 1.18 3.16.9.1-.7.38-1.18.69-1.45-2.42-.27-4.96-1.21-4.96-5.38 0-1.19.42-2.16 1.12-2.92-.11-.28-.49-1.39.11-2.89 0 0 .92-.29 3 1.12a10.4 10.4 0 0 1 5.46 0c2.08-1.41 3-1.12 3-1.12.6 1.5.22 2.61.11 2.89.7.76 1.12 1.73 1.12 2.92 0 4.18-2.55 5.1-4.98 5.37.39.34.74 1.01.74 2.04v3.02c0 .29.18.63.74.53A11 11 0 0 0 12 1.27Z" />
    </svg>
  )
}

function AppleMark({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
    </svg>
  )
}

function CopyCommand({ label, command }: { label: string; command: string }) {
  const [copied, setCopied] = useState(false)

  function handleCopy() {
    navigator.clipboard?.writeText(command).then(() => {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div className="mt-4 rounded-sm border border-border/70 bg-surface p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <div className="mt-1.5 flex items-center justify-between gap-2">
        <code className="overflow-x-auto whitespace-nowrap font-mono text-[11px] text-foreground">
          {command}
        </code>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex shrink-0 items-center gap-1 rounded-sm border border-border bg-card px-2 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground"
        >
          {copied ? <Check className="h-3 w-3 text-spo" /> : <Copy className="h-3 w-3" />}
          <span>{copied ? 'Copiado' : 'Copiar'}</span>
        </button>
      </div>
    </div>
  )
}

function SpoPlayerPage() {
  const [downloads, setDownloads] = useState<ReleaseDownloads>(DEFAULT_RELEASES)
  const [releaseNotes, setReleaseNotes] = useState<ParsedReleaseNotes>(DEFAULT_RELEASE_NOTES)
  const [stats, setStats] = useState({ stars: 1, forks: 0, releasesCount: 7 })
  const [visitorOs, setVisitorOs] = useState<DetectedOs>('windows')
  const [activeTab, setActiveTab] = useState<(typeof SCREENSHOT_TABS)[number]['id']>('inicio')
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [startedDownload, setStartedDownload] = useState<string | null>(null)
  const [notesExpanded, setNotesExpanded] = useState(false)
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null)

  useEffect(() => {
    setVisitorOs(detectVisitorOs())
  }, [])

  useEffect(() => {
    const controller = new AbortController()

    async function loadGitHubData() {
      try {
        const [repoRes, releasesRes] = await Promise.all([
          fetch(GITHUB_API_REPO_URL, { signal: controller.signal }),
          fetch(GITHUB_API_RELEASES_URL, { signal: controller.signal }),
        ])

        if (repoRes.ok) {
          const repoData = (await repoRes.json()) as {
            stargazers_count?: number
            forks_count?: number
          }
          setStats((prev) => ({
            ...prev,
            stars: repoData.stargazers_count ?? prev.stars,
            forks: repoData.forks_count ?? prev.forks,
          }))
        }

        if (releasesRes.ok) {
          const releasesData = (await releasesRes.json()) as GitHubRelease[]
          if (Array.isArray(releasesData) && releasesData.length > 0) {
            setDownloads(resolveDownloadsFromRelease(releasesData[0], DEFAULT_RELEASES))
            const releaseWithBody = releasesData.find(
              (release) => typeof release.body === 'string' && release.body.trim().length > 0,
            )
            if (releaseWithBody?.body) {
              setReleaseNotes(
                parseGitHubReleaseNotes(
                  releaseWithBody.body,
                  releaseWithBody.tag_name,
                  DEFAULT_RELEASE_NOTES,
                ),
              )
            }
            setStats((prev) => ({
              ...prev,
              releasesCount: releasesData.length,
            }))
          }
        }
      } catch {
        // Fallback to verified static v0.1.55 release metadata if offline or rate-limited
      }
    }

    loadGitHubData()
    return () => controller.abort()
  }, [])

  useEffect(() => {
    if (!lightboxOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setLightboxOpen(false)
        return
      }
      const currentIdx = SCREENSHOT_TABS.findIndex((t) => t.id === activeTab)
      if (event.key === 'ArrowRight') {
        setActiveTab(SCREENSHOT_TABS[(currentIdx + 1) % SCREENSHOT_TABS.length].id)
      } else if (event.key === 'ArrowLeft') {
        setActiveTab(
          SCREENSHOT_TABS[(currentIdx - 1 + SCREENSHOT_TABS.length) % SCREENSHOT_TABS.length].id,
        )
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [lightboxOpen, activeTab])

  const primaryDownload = getPrimaryDownload(visitorOs, downloads)
  const currentShotIndex = SCREENSHOT_TABS.findIndex((tab) => tab.id === activeTab)
  const currentShot = SCREENSHOT_TABS[currentShotIndex] ?? SCREENSHOT_TABS[0]

  function stepShot(delta: number) {
    const nextIndex = (currentShotIndex + delta + SCREENSHOT_TABS.length) % SCREENSHOT_TABS.length
    setActiveTab(SCREENSHOT_TABS[nextIndex].id)
  }

  return (
    <>
      {/* 1. Hero — Qué es y descarga inmediata */}
      <section className="relative overflow-hidden border-b border-border/70 bg-grid">
        <div className="pointer-events-none absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-spo/15 blur-3xl" />

        <div className="relative mx-auto flex max-w-4xl flex-col items-center px-4 py-16 text-center sm:px-6 md:py-24">
          <div className="rounded-xl border border-border bg-card p-4 shadow-card">
            <img
              src="/images/spoplayer-icon.png"
              alt="Logo de SpoPlayer"
              className="h-24 w-24 rounded-2xl object-cover"
            />
          </div>

          <h1 className="mt-8 text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            SpoPlayer
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Un reproductor de música completamente gratis, sin anuncios, suscripciones ni contenido
            promocional.
          </p>

          <div className="mt-8 flex w-full max-w-sm flex-col items-center gap-3">
            <a
              href={primaryDownload.href}
              onClick={() => setStartedDownload(primaryDownload.platform)}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-spo px-6 py-3.5 text-sm font-semibold text-spo-foreground shadow-card transition-all hover:brightness-110"
            >
              <Download className="h-4 w-4" />
              {primaryDownload.label}
            </a>

            <a
              href="#ediciones"
              className="text-xs text-muted-foreground transition-colors hover:text-spo"
            >
              Ver todas las ediciones (Windows, macOS y Linux)
            </a>

            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-sm border border-border bg-surface/80 px-5 py-2.5 text-xs font-medium text-foreground transition-colors hover:bg-surface-2"
            >
              <GithubMark className="h-4 w-4" />
              Ver código en GitHub
            </a>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 text-spo">
              <ShieldCheck className="h-3.5 w-3.5" />
              Código abierto (Licencia MIT)
            </span>
            <span>·</span>
            <span>Sin rastreadores</span>
            <span>·</span>
            <span>Versión {downloads.version}</span>
          </div>

          {startedDownload && (
            <div
              role="status"
              className="mt-6 flex w-full max-w-md items-center justify-between gap-3 rounded-md border border-spo/40 bg-card/95 px-4 py-3 text-left text-xs text-foreground shadow-card"
            >
              <span>
                ¡Tu descarga para <strong className="text-spo">{startedDownload}</strong> comenzó!
                Si es tu primera vez, revisa la{' '}
                <a href="#guia-rapida" className="underline hover:text-spo">
                  guía rápida
                </a>
                .
              </span>
              <button
                type="button"
                aria-label="Cerrar aviso"
                onClick={() => setStartedDownload(null)}
                className="shrink-0 rounded-sm p-1 text-muted-foreground hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 2. Capturas — Ver el reproductor antes de leer */}
      <section className="border-b border-border/70">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className="font-mono text-xs uppercase tracking-widest text-spo">// Capturas</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Así luce SpoPlayer</h2>

          <div className="mt-8 flex flex-wrap gap-2">
            {SCREENSHOT_TABS.map((tab) => {
              const isActive = tab.id === activeTab
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-label={`Ver ${tab.label}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-sm border px-4 py-2 text-xs font-medium transition-colors ${
                    isActive
                      ? 'border-spo bg-spo text-spo-foreground'
                      : 'border-border bg-card text-muted-foreground hover:bg-surface-2 hover:text-foreground'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Ampliar captura: ${currentShot.label}`}
            className="group relative mt-6 block w-full overflow-hidden rounded-lg border border-border bg-surface text-left shadow-card"
          >
            <img
              src={currentShot.src}
              alt={currentShot.alt}
              className="w-full object-cover transition-transform duration-300 group-hover:scale-[1.01]"
            />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-sm border border-border bg-background/85 px-2.5 py-1 font-mono text-[11px] text-foreground backdrop-blur-sm">
              <Maximize2 className="h-3 w-3 text-spo" />
              Ampliar
            </span>
          </button>
          <p className="mt-3 text-sm text-muted-foreground">{currentShot.caption}</p>
        </div>
      </section>

      {/* 3. Descarga e instalación — Ediciones + Guía rápida en un mismo flujo */}
      <section id="ediciones" className="border-b border-border/70">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className="font-mono text-xs uppercase tracking-widest text-spo">
            // Descarga e instalación
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Ediciones</h2>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {/* Windows */}
            <div className="rounded-lg border border-border bg-card p-6">
              <div className="flex items-start gap-4">
                <Monitor className="mt-0.5 h-6 w-6 shrink-0 text-spo" />
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Windows</h3>
                  <p className="text-sm text-muted-foreground">Windows 10 y 11 (64-bit)</p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={downloads.windowsExe}
                  onClick={() => setStartedDownload('Windows')}
                  className="inline-flex items-center gap-2 rounded-sm bg-spo px-4 py-2 text-xs font-semibold text-spo-foreground transition-all hover:brightness-110"
                >
                  <Download className="h-3.5 w-3.5" />
                  Descarga .exe
                </a>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                Si Windows SmartScreen muestra un aviso la primera vez, pulsa{' '}
                <strong className="text-foreground">Más información</strong> y luego{' '}
                <strong className="text-foreground">Ejecutar de todas formas</strong>.
              </p>
            </div>

            {/* macOS */}
            <div className="rounded-lg border border-border bg-card p-6">
              <div className="flex items-start gap-4">
                <AppleMark className="mt-0.5 h-6 w-6 shrink-0 text-spo" />
                <div>
                  <h3 className="text-lg font-semibold text-foreground">macOS</h3>
                  <p className="text-sm text-muted-foreground">Apple Silicon e Intel</p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={downloads.macArm64}
                  onClick={() => setStartedDownload('macOS (Apple Silicon)')}
                  className="inline-flex items-center gap-2 rounded-sm bg-spo px-4 py-2 text-xs font-semibold text-spo-foreground transition-all hover:brightness-110"
                >
                  <Download className="h-3.5 w-3.5" />
                  Apple Silicon
                </a>
                <a
                  href={downloads.macX64}
                  onClick={() => setStartedDownload('macOS (Intel)')}
                  className="inline-flex items-center gap-2 rounded-sm bg-spo px-4 py-2 text-xs font-semibold text-spo-foreground transition-all hover:brightness-110"
                >
                  <Download className="h-3.5 w-3.5" />
                  Intel
                </a>
              </div>
              <CopyCommand
                label="Tras arrastrar SpoPlayer.app a Aplicaciones, si ves aviso de app sin firmar:"
                command="xattr -cr /Applications/SpoPlayer.app"
              />
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                En macOS recientes, si vuelve a pedir confirmación, ve a{' '}
                <strong className="text-foreground">
                  Ajustes del Sistema → Privacidad y seguridad → Abrir de todos modos
                </strong>
                .
              </p>
            </div>

            {/* Linux */}
            <div className="rounded-lg border border-border bg-card p-6">
              <div className="flex items-start gap-4">
                <Terminal className="mt-0.5 h-6 w-6 shrink-0 text-spo" />
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Linux</h3>
                  <p className="text-sm text-muted-foreground">AppImage y Debian/Ubuntu</p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={downloads.linuxAppImage}
                  onClick={() => setStartedDownload('Linux (AppImage)')}
                  className="inline-flex items-center gap-2 rounded-sm bg-spo px-4 py-2 text-xs font-semibold text-spo-foreground transition-all hover:brightness-110"
                >
                  <Download className="h-3.5 w-3.5" />
                  AppImage
                </a>
                <a
                  href={downloads.linuxDeb}
                  onClick={() => setStartedDownload('Linux (.deb)')}
                  className="inline-flex items-center gap-2 rounded-sm bg-spo px-4 py-2 text-xs font-semibold text-spo-foreground transition-all hover:brightness-110"
                >
                  <Download className="h-3.5 w-3.5" />
                  .deb
                </a>
              </div>
              <CopyCommand
                label="Instalar directo con un comando (Ubuntu / Debian / Mint):"
                command={`wget -O /tmp/spoplayer.deb "${downloads.linuxDeb}" && sudo apt install /tmp/spoplayer.deb`}
              />
              <CopyCommand
                label="O si bajaste el AppImage (en tu carpeta de descargas):"
                command='cd "$(xdg-user-dir DOWNLOAD 2>/dev/null || echo ~/Downloads)" && chmod +x SpoPlayer-*.AppImage'
              />
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                Luego abre el AppImage con doble clic. En Ubuntu 22.04+ requiere{' '}
                <code className="font-mono text-[11px] text-foreground">libfuse2</code> (o{' '}
                <code className="font-mono text-[11px] text-foreground">libfuse2t64</code> en
                24.04).
              </p>
            </div>

            {/* Android */}
            <div className="rounded-lg border border-border bg-card/60 p-6 opacity-75">
              <div className="flex items-start gap-4">
                <Smartphone className="mt-0.5 h-6 w-6 shrink-0 text-muted-foreground" />
                <div>
                  <h3 className="text-lg font-semibold text-muted-foreground">Android</h3>
                  <p className="text-sm text-muted-foreground">
                    En planeación para próximas versiones
                  </p>
                </div>
              </div>
              <div className="mt-5">
                <span className="inline-flex cursor-not-allowed items-center rounded-sm border border-border bg-surface px-4 py-2 text-xs font-medium text-muted-foreground">
                  Próximamente
                </span>
              </div>
            </div>
          </div>

          <div id="guia-rapida" className="mt-10 border-t border-border/70 pt-10">
            <p className="font-mono text-xs uppercase tracking-widest text-spo">
              // Guía rápida en 3 pasos
            </p>
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {QUICK_STEPS.map((item) => (
                <div key={item.step} className="rounded-lg border border-border bg-card p-6">
                  <span className="font-mono text-xs text-spo">{item.step}</span>
                  <h3 className="mt-2 text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Funciones y atajos */}
      <section className="border-b border-border/70">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className="font-mono text-xs uppercase tracking-widest text-spo">// Sobre la app</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">¿Qué incluye?</h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground">
            SpoPlayer es un reproductor de música de escritorio con letras sincronizadas estilo
            karaoke, visualizadores reactivos, ecualizador gráfico y máxima personalización.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SPOPLAYER_FEATURES.map((feature) => {
              const Icon = FEATURE_ICONS[feature.id]
              return (
                <div
                  key={feature.id}
                  className="rounded-lg border border-border bg-card p-6 transition-colors hover:border-spo/40"
                >
                  <Icon className="h-5 w-5 text-spo" />
                  <h3 className="mt-4 text-base font-semibold text-foreground">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>

          <div className="mt-10 overflow-hidden rounded-lg border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border bg-surface px-5 py-3">
              <span className="font-mono text-xs text-muted-foreground">Atajos de teclado</span>
              <span className="font-mono text-[11px] text-spo">100% personalizables</span>
            </div>
            <div className="grid divide-y divide-border md:grid-cols-2 md:divide-x md:divide-y-0">
              {KEYBOARD_SHORTCUTS.map((item, idx) => (
                <div
                  key={item.action}
                  className={`flex items-center justify-between px-5 py-3.5 text-sm ${
                    idx >= 2 ? 'md:border-t md:border-border' : ''
                  }`}
                >
                  <span className="text-muted-foreground">{item.action}</span>
                  <kbd className="rounded-sm border border-border bg-surface-2 px-2.5 py-1 font-mono text-xs text-foreground">
                    {item.keys}
                  </kbd>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Novedades y respaldo en GitHub */}
      <section className="border-b border-border/70">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className="font-mono text-xs uppercase tracking-widest text-spo">// Novedades</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Notas de la versión
          </h2>

          <div className="mt-8 overflow-hidden rounded-lg border border-border bg-card">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface px-5 py-3.5">
              <span className="font-mono text-xs text-foreground">
                Versión {releaseNotes.version}
              </span>
              <a
                href={GITHUB_RELEASES_LATEST_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-spo transition-opacity hover:opacity-80"
              >
                Ver en GitHub
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    Novedades en SpoPlayer {releaseNotes.version}
                  </h3>
                  <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
                    {releaseNotes.intro}
                  </p>
                </div>

                {releaseNotes.groups.length > 2 && (
                  <button
                    type="button"
                    onClick={() => setNotesExpanded((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-surface px-3 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-spo/50"
                  >
                    <span>
                      {notesExpanded
                        ? 'Ocultar detalle'
                        : `Ver las ${releaseNotes.groups.length} secciones`}
                    </span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        notesExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                )}
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {(notesExpanded ? releaseNotes.groups : releaseNotes.groups.slice(0, 2)).map(
                  (group) => (
                    <div
                      key={group.heading}
                      className="rounded-md border border-border/70 bg-surface/60 p-5"
                    >
                      <h4 className="text-sm font-semibold text-foreground">{group.heading}</h4>
                      <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                        {group.items.map((item) => (
                          <li key={`${group.heading}-${item.label ?? ''}-${item.text}`}>
                            {item.label && (
                              <strong className="font-medium text-foreground">{item.label} </strong>
                            )}
                            <span>{item.text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-lg border border-border bg-card p-6 transition-colors hover:border-spo/40"
            >
              <Star className="h-5 w-5 shrink-0 text-spo" />
              <div>
                <div className="text-2xl font-bold text-foreground">{stats.stars}</div>
                <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                  Estrellas en GitHub
                </div>
              </div>
            </a>

            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-lg border border-border bg-card p-6 transition-colors hover:border-spo/40"
            >
              <GitFork className="h-5 w-5 shrink-0 text-spo" />
              <div>
                <div className="text-2xl font-bold text-foreground">{stats.forks}</div>
                <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                  Forks
                </div>
              </div>
            </a>

            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-lg border border-border bg-card p-6 transition-colors hover:border-spo/40"
            >
              <Tag className="h-5 w-5 shrink-0 text-spo" />
              <div>
                <div className="text-2xl font-bold text-foreground">{stats.releasesCount}</div>
                <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                  Versiones publicadas
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* 6. Preguntas frecuentes */}
      <section>
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 md:py-20">
          <p className="font-mono text-xs uppercase tracking-widest text-spo">// Dudas</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Preguntas frecuentes
          </h2>

          <div className="mt-8 divide-y divide-border overflow-hidden rounded-lg border border-border bg-card">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-medium text-foreground transition-colors hover:bg-surface-2 sm:text-base"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${
                        isOpen ? 'rotate-180 text-spo' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-border/50 bg-surface/50 px-6 py-4 text-sm leading-relaxed text-muted-foreground">
                      {item.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Lightbox de capturas */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentShot.alt}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 px-4 py-6 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-5xl rounded-lg border border-border bg-card p-3 shadow-card sm:p-4"
          >
            <div className="mb-3 flex items-center justify-between gap-4 px-1">
              <span className="text-sm font-medium text-foreground">{currentShot.label}</span>
              <button
                type="button"
                aria-label="Cerrar vista ampliada"
                onClick={() => setLightboxOpen(false)}
                className="rounded-sm p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative overflow-hidden rounded-md bg-surface">
              <img
                src={currentShot.src}
                alt={currentShot.alt}
                className="max-h-[75vh] w-full object-contain"
              />
              <button
                type="button"
                aria-label="Captura anterior"
                onClick={() => stepShot(-1)}
                className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full border border-border bg-background/85 p-2 text-foreground backdrop-blur-sm hover:border-spo"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Siguiente captura"
                onClick={() => stepShot(1)}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-border bg-background/85 p-2 text-foreground backdrop-blur-sm hover:border-spo"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 px-1 text-xs text-muted-foreground sm:text-sm">
              {currentShot.caption}
            </p>
          </div>
        </div>
      )}
    </>
  )
}
