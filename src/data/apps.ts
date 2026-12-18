export interface AppCatalogItem {
  id: string
  name: string
  description: string
  status: 'available' | 'upcoming'
  statusLabel: string
  to?: '/spoplayer'
  iconSrc?: string
  iconAlt?: string
  tags: readonly string[]
}

export const APP_CATALOG: readonly AppCatalogItem[] = [
  {
    id: 'spoplayer',
    name: 'SpoPlayer',
    description: 'Reproductor de música gratis, sin anuncios.',
    status: 'available',
    statusLabel: 'Disponible',
    to: '/spoplayer',
    iconSrc: '/images/spoplayer-icon.png',
    iconAlt: 'Ícono de SpoPlayer',
    tags: [
      'música',
      'audio',
      'karaoke',
      'modo zen',
      'ecualizador',
      'windows',
      'macos',
      'linux',
      'gratis',
      'escritorio',
    ],
  },
  {
    id: 'coming-soon',
    name: 'Próximamente...',
    description: 'Nuevas apps en camino.',
    status: 'upcoming',
    statusLabel: 'En desarrollo',
    tags: ['próximamente', 'desarrollo', 'code ia'],
  },
]
