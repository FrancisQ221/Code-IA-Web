import { useId } from 'react'

interface CodeIALogoProps {
  className?: string
  animated?: boolean
}

export function CodeIALogo({ className = 'h-8 w-8', animated = true }: CodeIALogoProps) {
  const uid = useId().replace(/:/g, '')
  const wheelGradId = `ciaWheel-${uid}`
  const spokeGradId = `ciaSpoke-${uid}`
  const codeGradId = `ciaCode-${uid}`
  const glowId = `ciaGlowS-${uid}`

  return (
    <svg
      viewBox="0 0 200 200"
      aria-label="Logo Code IA"
      role="img"
      className={className}
    >
      <defs>
        <linearGradient id={wheelGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--cyan)" />
          <stop offset="55%" stopColor="var(--primary)" />
          <stop offset="100%" stopColor="var(--cyan)" />
        </linearGradient>

        <linearGradient id={spokeGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--cyan)" stopOpacity="0.85" />
          <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.95" />
        </linearGradient>

        <linearGradient id={codeGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--foreground)" />
          <stop offset="45%" stopColor="var(--cyan)" />
          <stop offset="100%" stopColor="var(--primary)" />
        </linearGradient>

        <filter id={glowId} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Flared steering wheel spokes (behind rim) */}
      <path
        d="M 52 84 C 72 86 84 82 96 76 L 96 124 C 110 132 114 142 116 157 L 94 157 C 92 134 86 120 52 116 Z"
        fill={`url(#${spokeGradId})`}
        fillOpacity="0.28"
        stroke={`url(#${spokeGradId})`}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Steering wheel rim (with right opening for </>) */}
      <path
        d="M 157 67 A 59 59 0 1 0 157 133"
        fill="none"
        stroke={`url(#${wheelGradId})`}
        strokeWidth="12"
        strokeLinecap="round"
        filter={animated ? `url(#${glowId})` : undefined}
        className={animated ? 'animate-draw' : undefined}
      />

      {/* Rim speed highlights (top & bottom arcs) */}
      <path
        d="M 65 55 A 59 59 0 0 1 132 45"
        fill="none"
        stroke="var(--foreground)"
        strokeOpacity="0.55"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M 128 156 A 59 59 0 0 0 152 138"
        fill="none"
        stroke="var(--cyan)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Left AI circuit & speed traces */}
      <g
        fill="none"
        stroke="var(--cyan)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M 84 92 L 66 92 L 56 84 L 30 84" />
        <path d="M 78 100 L 18 100" />
        <path d="M 84 108 L 64 108 L 54 116 L 26 116" />
        <path d="M 52 94 L 36 94" strokeOpacity="0.7" />
      </g>

      {/* Circuit terminal nodes */}
      <circle
        cx="27"
        cy="84"
        r="3.8"
        fill="var(--background)"
        stroke="var(--cyan)"
        strokeWidth="2.5"
        className={animated ? 'animate-pulse-dot' : undefined}
      />
      <circle
        cx="15"
        cy="100"
        r="4.2"
        fill="var(--cyan)"
        className={animated ? 'animate-pulse-dot' : undefined}
      />
      <circle
        cx="23"
        cy="116"
        r="3.8"
        fill="var(--background)"
        stroke="var(--primary)"
        strokeWidth="2.5"
        className={animated ? 'animate-pulse-dot' : undefined}
      />
      <circle cx="67" cy="92" r="2.6" fill="var(--foreground)" />
      <circle cx="65" cy="108" r="2.6" fill="var(--foreground)" />

      {/* Cutout halo behind </> for clean separation */}
      <g
        fill="none"
        stroke="var(--background)"
        strokeWidth="20"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M 118 75 L 92 100 L 118 125" />
        <line x1="145" y1="69" x2="127" y2="131" />
        <path d="M 155 75 L 181 100 L 155 125" />
      </g>

      {/* Bold </> code symbol */}
      <g
        fill="none"
        stroke={`url(#${codeGradId})`}
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter={animated ? `url(#${glowId})` : undefined}
        className={animated ? 'animate-draw' : undefined}
      >
        <path d="M 118 75 L 92 100 L 118 125" />
        <line x1="145" y1="69" x2="127" y2="131" />
        <path d="M 155 75 L 181 100 L 155 125" />
      </g>
    </svg>
  )
}
