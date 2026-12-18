export const GITHUB_REPO_URL = 'https://github.com/FrancisQ221/SpoPlayer'
export const GITHUB_ISSUES_URL = `${GITHUB_REPO_URL}/issues`
export const GITHUB_RELEASES_LATEST_URL = `${GITHUB_REPO_URL}/releases/latest`
export const GITHUB_API_REPO_URL = 'https://api.github.com/repos/FrancisQ221/SpoPlayer'
export const GITHUB_API_RELEASES_URL = `${GITHUB_API_REPO_URL}/releases?per_page=30`

export interface ReleaseDownloads {
  version: string
  windowsExe: string
  macArm64: string
  macX64: string
  linuxAppImage: string
  linuxDeb: string
}

export const DEFAULT_RELEASES: ReleaseDownloads = {
  version: 'v0.1.55',
  windowsExe: `${GITHUB_REPO_URL}/releases/download/v0.1.55/SpoPlayer-Setup-0.1.55.exe`,
  macArm64: `${GITHUB_REPO_URL}/releases/download/v0.1.55/SpoPlayer-0.1.55-arm64.dmg`,
  macX64: `${GITHUB_REPO_URL}/releases/download/v0.1.55/SpoPlayer-0.1.55-x64.dmg`,
  linuxAppImage: `${GITHUB_REPO_URL}/releases/download/v0.1.55/SpoPlayer-0.1.55.AppImage`,
  linuxDeb: `${GITHUB_REPO_URL}/releases/download/v0.1.55/spoplayer_0.1.55_amd64.deb`,
}

export const SPOPLAYER_FEATURES = [
  {
    id: 'zen',
    title: 'Modo Zen con karaoke',
    description:
      'Letras sincronizadas palabra por palabra y 4 visualizadores que toman los colores de la portada.',
  },
  {
    id: 'eq',
    title: 'Ecualizador de 5 bandas',
    description: 'De 60 Hz a 14 kHz, con presets como Bass Boost, Rock, Pop o Vocales.',
  },
  {
    id: 'mini',
    title: 'MiniPlayer flotante',
    description:
      'Una píldora tipo Dynamic Island para controlar tu música sobre cualquier app.',
  },
  {
    id: 'lastfm',
    title: 'Scrobbling con Last.fm',
    description: 'Envía lo que escuchas a tu perfil automáticamente.',
  },
  {
    id: 'discord',
    title: 'Discord Rich Presence',
    description: 'Muestra la canción, artista y portada en tu estado de Discord.',
  },
  {
    id: 'timer',
    title: 'Temporizador de apagado',
    description: 'Apaga la música con un suave desvanecimiento de volumen.',
  },
  {
    id: 'capsule',
    title: 'Cápsula Musical',
    description: 'Tus estadísticas: minutos escuchados y canciones favoritas.',
  },
] as const

export const KEYBOARD_SHORTCUTS = [
  { action: 'Reproducir / Pausar', keys: 'Espacio' },
  { action: 'Siguiente canción', keys: 'Ctrl + →' },
  { action: 'Canción anterior', keys: 'Ctrl + ←' },
  { action: 'Modo Zen', keys: 'V' },
  { action: 'Ecualizador', keys: 'E' },
  { action: 'Cápsula Musical', keys: 'S' },
  { action: 'Temporizador', keys: 'T' },
  { action: 'Búsqueda rápida', keys: 'Ctrl + K' },
] as const

export const SCREENSHOT_TABS = [
  {
    id: 'inicio',
    label: 'Pantalla de inicio',
    src: '/images/spoplayer-inicio.jpg',
    alt: 'SpoPlayer: Pantalla de inicio',
    caption:
      'Tus canciones favoritas, mixes diarios y recomendaciones al abrir la app con el tema Verde Esmeralda.',
  },
  {
    id: 'biblioteca',
    label: 'Tu biblioteca',
    src: '/images/spoplayer-biblioteca.png',
    alt: 'SpoPlayer: Tu biblioteca',
    caption:
      'Listas, álbumes, artistas, descargas y archivos locales en un solo lugar, con importación desde otras apps.',
  },
  {
    id: 'letras',
    label: 'Letras sincronizadas',
    src: '/images/spoplayer-letras.jpg',
    alt: 'SpoPlayer: Letras sincronizadas',
    caption:
      'Letras en vivo con modo cinemático, acceso directo al ecualizador y cola de reproducción.',
  },
  {
    id: 'zen',
    label: 'Modo Zen',
    src: '/images/spoplayer-modo-zen.jpg',
    alt: 'SpoPlayer: Modo Zen con visualizador reactivo',
    caption:
      'Visualizadores reactivos a la música en pantalla completa (Neo Skyline, Espectro, Ondas, Aura Orbital y Polvo Estelar).',
  },
  {
    id: 'miniplayer',
    label: 'MiniPlayer flotante',
    src: '/images/spoplayer-miniplayer.png',
    alt: 'SpoPlayer: MiniPlayer flotante compacto y expandido',
    caption:
      'Píldora flotante tipo Dynamic Island y vista expandida con onda reactiva para controlar tu música sobre cualquier app.',
  },
  {
    id: 'temas',
    label: 'Temas y estilo',
    src: '/images/spoplayer-temas.jpg',
    alt: 'SpoPlayer: Temas y personalización visual',
    caption:
      'Personaliza colores y fondos con temáticas exclusivas (Verde Esmeralda, Nocturne Vinyl, Cosmos, Nébula, Initial D y Neo Tokyo).',
  },
] as const

export const QUICK_STEPS = [
  {
    step: '01',
    title: 'Descarga',
    description: 'Elige tu sistema y baja el instalador de la última versión.',
  },
  {
    step: '02',
    title: 'Instala',
    description: 'Abre el archivo: .exe en Windows, .dmg en macOS, AppImage o .deb en Linux.',
  },
  {
    step: '03',
    title: 'Disfruta',
    description: 'Añade tu música, elige un visualizador y activa el Modo Zen.',
  },
] as const

export interface DonationOption {
  id: 'coffee' | 'breakfast' | 'heart'
  title: string
  amount: string | null
  description: string
  hostedButtonId: string
}

export const DONATION_OPTIONS: readonly DonationOption[] = [
  {
    id: 'coffee',
    title: 'Un café',
    amount: '$3',
    description: 'El clásico: un café para seguir programando de noche.',
    hostedButtonId: 'Y4EG2XZFL7UJQ',
  },
  {
    id: 'breakfast',
    title: 'Un desayuno',
    amount: '$7',
    description: 'Café con pan: energía completa para una sesión de código.',
    hostedButtonId: '5AHU6ZKS85ANY',
  },
  {
    id: 'heart',
    title: 'Lo que te mande el corazón',
    amount: null,
    description: 'Tú eliges la cantidad, sin mínimo.',
    hostedButtonId: 'HP8SHLUKANU8Y',
  },
]

export const FAQ_ITEMS = [
  {
    question: '¿Qué archivo descargo en Mac (Apple Silicon vs Intel)?',
    answer:
      'Si tu Mac tiene chip M1, M2, M3 o M4, descarga Apple Silicon. Si es un Mac anterior con procesador Intel, usa la opción Intel.',
  },
  {
    question: '¿Necesito cuenta o conexión permanente para usarlo?',
    answer:
      'No es obligatorio. Puedes reproducir tu música local desde el disco duro sin conexión, o usar las funciones en línea y letras sincronizadas cuando tengas internet.',
  },
  {
    question: '¿Cómo se actualiza SpoPlayer?',
    answer:
      'La aplicación detecta automáticamente cuando hay una nueva versión publicada en GitHub, y esta página siempre apunta al instalador más reciente.',
  },
  {
    question: '¿Cómo reporto un error o sugiero una mejora?',
    answer:
      'Puedes abrir un reporte directamente en la sección de Issues de GitHub usando el enlace al pie de la página.',
  },
] as const

export interface ReleaseNoteGroup {
  heading: string
  items: { label?: string; text: string }[]
}

export interface ParsedReleaseNotes {
  version: string
  intro: string
  groups: ReleaseNoteGroup[]
}

function cleanInlineMarkdown(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .trim()
}

export function parseGitHubReleaseNotes(
  markdown: string,
  version: string,
  fallback: ParsedReleaseNotes,
): ParsedReleaseNotes {
  const lines = markdown.split(/\r?\n/)
  const groups: ReleaseNoteGroup[] = []
  let currentGroup: ReleaseNoteGroup | null = null
  const introLines: string[] = []

  for (const rawLine of lines) {
    const trimmed = rawLine.trim()
    if (!trimmed || trimmed === '---' || /^#\s+/.test(trimmed)) {
      continue
    }

    const headingMatch = trimmed.match(/^#{2,3}\s+(.+)$/)
    if (headingMatch) {
      currentGroup = {
        heading: cleanInlineMarkdown(headingMatch[1]),
        items: [],
      }
      groups.push(currentGroup)
      continue
    }

    const bulletMatch = rawLine.match(/^\s*[-*]\s+(.+)$/)
    if (bulletMatch) {
      const content = bulletMatch[1].trim()
      if (!currentGroup) {
        currentGroup = { heading: 'Cambios destacados', items: [] }
        groups.push(currentGroup)
      }

      const labeledMatch = content.match(/^\*\*([^*]+)\*\*\s*(.*)$/)
      if (labeledMatch) {
        const label = cleanInlineMarkdown(labeledMatch[1])
        const rest = cleanInlineMarkdown(labeledMatch[2])
        currentGroup.items.push(rest ? { label, text: rest } : { text: label })
      } else {
        currentGroup.items.push({ text: cleanInlineMarkdown(content) })
      }
      continue
    }

    if (!currentGroup) {
      introLines.push(cleanInlineMarkdown(trimmed))
    } else if (currentGroup.items.length === 0) {
      currentGroup.items.push({ text: cleanInlineMarkdown(trimmed) })
    }
  }

  const nonEmptyGroups = groups.filter((group) => group.items.length > 0)
  if (nonEmptyGroups.length === 0) {
    return fallback
  }

  return {
    version,
    intro: introLines.join(' ') || fallback.intro,
    groups: nonEmptyGroups,
  }
}

const RELEASE_V0155_GROUPS: ReleaseNoteGroup[] = [
  {
    heading: '🎨 Estética, Interfaz y Temas',
    items: [
      {
        label: 'Identidad por defecto Verde Esmeralda + Modo Ligero/Accesible:',
        text: 'Diseño inicial limpio, de alto contraste, con botones bien definidos y libre de animaciones pesadas para conservar recursos del dispositivo.',
      },
      {
        label: 'Adaptación cromática automática:',
        text: 'Los temas integrados (Nocturne Vinyl, Cosmos, Nebula, Initial D, Neo-Tokyo) aplican su paleta al instante o extraen el color dominante de tu fondo.',
      },
      {
        label: 'Fondo ambiental dinámico (Ambient Glow):',
        text: 'Inicio y el MiniPlayer proyectan un resplandor suave del color dominante de la portada en reproducción.',
      },
      {
        label: 'Transiciones fluidas e indicador en vivo:',
        text: 'Hero Morph en pantalla completa, barras animadas en pistas activas, cabeceras editoriales con degradados armónicos y barra de progreso con tooltip de tiempo exacto.',
      },
    ],
  },
  {
    heading: '⚙️ Nuevo apartado de Personalización en Apariencia',
    items: [
      {
        label: 'Selector de Tono Oscuro real:',
        text: 'Elige entre Oscuro Estándar, Negro OLED Puro (#000000) o Pizarra Suave con vista previa en vivo.',
      },
      {
        label: 'Personalización de Letras y Layout Presets:',
        text: 'Fuente, tamaño, alineación, desenfoque opcional en líneas inactivas y modo Bajo Consumo / Densidad de UI.',
      },
    ],
  },
  {
    heading: '🎛️ Controles Temáticos Funcionales',
    items: [
      {
        label: 'Nocturne Vinyl:',
        text: 'Palanca 33⅓ / 45 RPM, slider Pitch ±8%, botón Dust FX (calidez analógica en Web Audio) y sello 180g DMM directo al ecualizador.',
      },
      {
        label: 'Cosmos, Nebula y Neo-Tokyo:',
        text: 'Indicadores interactivos, radar SONAR SCAN, Orbe de reproducción/Zen y visor de telemetría real GRID / MESH.',
      },
    ],
  },
  {
    heading: '⚡ Productividad, Uso Diario y Sincronización',
    items: [
      {
        label: 'Paleta de Comandos (Ctrl + K) y Ambientes:',
        text: 'Perfiles rápidos de 1 clic (Modo Noche, Modo Enfoque, Estudio Hi-Fi), Drag & Drop hacia la sidebar, Auto-Radio continua y selección múltiple por lotes.',
      },
      {
        label: 'Base de datos y rendimiento:',
        text: 'Optimización del almacenamiento local, cola de sincronización offline y migración de esquema para consultas más rápidas.',
      },
    ],
  },
]

export const DEFAULT_RELEASE_NOTES: ParsedReleaseNotes = {
  version: 'v0.1.55',
  intro:
    'Esta versión introduce una renovación integral de diseño, rendimiento visual, personalización profunda y productividad diaria para escritorio.',
  groups: RELEASE_V0155_GROUPS,
}
