/**
 * Line drawings in champagne for each project, drawn for the Night atelier theme.
 * They are decorative, so every SVG is hidden from screen readers.
 */

const gold = "#CBB08A"
const soft = "rgba(203,176,138,0.3)"

type ArtProps = { className?: string }

function Svg({ viewBox, className, children }: { viewBox: string; className?: string; children: React.ReactNode }) {
  return (
    <svg viewBox={viewBox} aria-hidden="true" className={className ?? "block h-auto w-full"} fill="none" strokeLinecap="round">
      {children}
    </svg>
  )
}

export function EquitywalaArt({ className }: ArtProps) {
  return (
    <Svg viewBox="0 0 640 460" className={className}>
      <rect x="40" y="40" width="560" height="380" rx="14" stroke={soft} />
      <line x1="40" y1="84" x2="600" y2="84" stroke={soft} />
      <circle cx="66" cy="62" r="4" fill={gold} />
      <circle cx="82" cy="62" r="4" stroke={soft} />
      <circle cx="98" cy="62" r="4" stroke={soft} />
      <path
        d="M72 300 C130 290 160 240 210 248 S300 190 350 200 S450 130 520 120 L568 110 L568 360 L72 360 Z"
        fill="rgba(203,176,138,0.08)"
      />
      <path
        className="at-draw"
        d="M72 300 C130 290 160 240 210 248 S300 190 350 200 S450 130 520 120 L568 110"
        stroke={gold}
        strokeWidth="1.5"
      />
      <line x1="72" y1="360" x2="568" y2="360" stroke={soft} />
      <circle cx="520" cy="120" r="5" fill={gold} />
      <rect x="72" y="112" width="150" height="56" rx="8" stroke={soft} />
      <rect x="236" y="112" width="150" height="56" rx="8" stroke={soft} />
      <line x1="88" y1="132" x2="160" y2="132" stroke={gold} strokeWidth="1.5" />
      <line x1="88" y1="150" x2="190" y2="150" stroke={soft} />
      <line x1="252" y1="132" x2="310" y2="132" stroke={gold} strokeWidth="1.5" />
      <line x1="252" y1="150" x2="350" y2="150" stroke={soft} />
      <line x1="72" y1="390" x2="300" y2="390" stroke={soft} />
    </Svg>
  )
}

export function PhoenixArt({ className }: ArtProps) {
  return (
    <Svg viewBox="0 0 600 300" className={className}>
      <circle cx="300" cy="150" r="110" stroke={soft} />
      <ellipse cx="300" cy="150" rx="46" ry="110" stroke={soft} />
      <ellipse cx="300" cy="150" rx="88" ry="110" stroke={soft} />
      <path d="M190 150 H410 M204 100 H396 M204 200 H396" stroke={soft} />
      <path d="M110 230 C180 120 420 120 490 70" stroke={gold} strokeWidth="1.5" />
      <circle cx="110" cy="230" r="5" fill={gold} />
      <circle cx="490" cy="70" r="5" fill={gold} />
    </Svg>
  )
}

export function MeekoArt({ className }: ArtProps) {
  return (
    <Svg viewBox="0 0 600 300" className={className}>
      <circle cx="300" cy="150" r="26" stroke={gold} strokeWidth="1.5" />
      {[
        [160, 80, 16],
        [160, 220, 16],
        [440, 80, 16],
        [440, 220, 16],
        [300, 40, 12],
      ].map(([cx, cy, r]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} stroke={soft} />
      ))}
      <path d="M176 86 L276 140 M176 214 L276 160 M424 86 L324 140 M424 214 L324 160 M300 52 L300 124" stroke={soft} />
      <circle cx="300" cy="150" r="5" fill={gold} />
    </Svg>
  )
}

export function ScoutArt({ className }: ArtProps) {
  const bars = [
    [100, 150, 100],
    [170, 110, 140],
    [310, 130, 120],
    [380, 170, 80],
    [450, 196, 54],
  ]
  return (
    <Svg viewBox="0 0 600 300" className={className}>
      <line x1="80" y1="250" x2="520" y2="250" stroke={soft} />
      {bars.map(([x, y, h]) => (
        <rect key={x} x={x} y={y} width="44" height={h} rx="4" stroke={soft} />
      ))}
      <rect x="240" y="60" width="44" height="190" rx="4" fill="rgba(203,176,138,0.2)" stroke={gold} strokeWidth="1.5" />
      <text x="262" y="48" textAnchor="middle" fill={gold} fontSize="16" fontFamily="var(--font-body), sans-serif">
        94
      </text>
    </Svg>
  )
}

export function PitstopArt({ className }: ArtProps) {
  return (
    <Svg viewBox="0 0 600 300" className={className}>
      <rect x="230" y="24" width="140" height="252" rx="22" stroke={soft} />
      <line x1="280" y1="42" x2="320" y2="42" stroke={soft} />
      <rect x="248" y="70" width="104" height="60" rx="8" stroke={gold} strokeWidth="1.5" />
      <path d="M248 150 H352 M248 170 H330 M248 190 H340" stroke={soft} />
      <rect x="248" y="222" width="104" height="30" rx="15" fill={gold} />
      <circle cx="140" cy="150" r="40" stroke={soft} />
      <circle cx="460" cy="150" r="40" stroke={soft} />
      <circle cx="140" cy="150" r="4" fill={gold} />
      <circle cx="460" cy="150" r="4" fill={gold} />
    </Svg>
  )
}

export function CodeArt({ className }: ArtProps) {
  return (
    <Svg viewBox="0 0 600 300" className={className}>
      <rect x="120" y="40" width="360" height="220" rx="14" stroke={soft} />
      <line x1="120" y1="80" x2="480" y2="80" stroke={soft} />
      <circle cx="144" cy="60" r="4" fill={gold} />
      <path d="M160 120 L190 140 L160 160" stroke={gold} strokeWidth="1.5" />
      <path d="M210 160 H290" stroke={gold} strokeWidth="1.5" />
      <path d="M160 200 H400 M160 228 H330" stroke={soft} />
    </Svg>
  )
}

/** The drawing for a project card, with a code window as the fallback. */
export function ProjectArt({ slug, className }: { slug: string; className?: string }) {
  switch (slug) {
    case "phoenix-lei-portal":
      return <PhoenixArt className={className} />
    case "meeko-go":
      return <MeekoArt className={className} />
    case "supplierscout":
      return <ScoutArt className={className} />
    case "pitstop":
      return <PitstopArt className={className} />
    case "ssit-equitywala":
      return <EquitywalaArt className={className} />
    default:
      return <CodeArt className={className} />
  }
}
