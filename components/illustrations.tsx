/* Hand-drawn SVG illustrations for the redesign. All decorative art is aria-hidden;
   the hero system map carries a text label. When the visitor prefers reduced motion,
   MotionGuard pauses every SVG animation and .js-motion hides the moving dots. */

const FONT_BODY = "var(--font-body), Instrument Sans, sans-serif"
const FONT_DISPLAY = "var(--font-display-face), Bricolage Grotesque, sans-serif"

export function SystemMap() {
  const paths = [
    { id: "sm-p1", d: "M140 210 H210" },
    { id: "sm-p2", d: "M300 210 C330 210 330 110 360 110" },
    { id: "sm-p3", d: "M300 210 C330 210 330 180 360 180" },
    { id: "sm-p4", d: "M300 210 C330 210 330 245 360 245" },
    { id: "sm-p5", d: "M300 210 C330 210 330 312 360 312" },
    { id: "sm-p6", d: "M440 110 C460 110 460 80 480 80" },
    { id: "sm-p7", d: "M440 245 C460 245 460 210 480 210" },
    { id: "sm-p8", d: "M440 312 C460 312 460 340 480 340" },
  ]
  const dots: { path: string; r: number; dur: string; begin: string }[] = [
    { path: "sm-p1", r: 5, dur: "1.6s", begin: "0s" },
    { path: "sm-p1", r: 5, dur: "1.6s", begin: "0.8s" },
    { path: "sm-p2", r: 4, dur: "2.2s", begin: "0.3s" },
    { path: "sm-p3", r: 4, dur: "1.9s", begin: "0.9s" },
    { path: "sm-p4", r: 4, dur: "2s", begin: "0.5s" },
    { path: "sm-p5", r: 4, dur: "2.4s", begin: "1.2s" },
    { path: "sm-p6", r: 4, dur: "1.8s", begin: "0.6s" },
    { path: "sm-p7", r: 4, dur: "1.7s", begin: "1.1s" },
    { path: "sm-p8", r: 4, dur: "2.1s", begin: "0.2s" },
  ]
  const workers = [
    { y: 92, label: "renewals" },
    { y: 162, label: "payments" },
    { y: 227, label: "emails" },
    { y: 294, label: "reports" },
  ]
  const stores = [
    { y: 62, label: "Postgres" },
    { y: 192, label: "Razorpay" },
    { y: 322, label: "S3" },
  ]

  return (
    <svg
      role="img"
      aria-label="Illustration: requests flowing from a React app through a Go API and a pool of workers to Postgres, payment gateways and S3"
      viewBox="0 0 560 420"
      className="block h-auto w-full"
    >
      <g fill="none" stroke="#C9D0DB" strokeWidth={2}>
        {paths.map((p) => (
          <path key={p.id} id={p.id} d={p.d} />
        ))}
      </g>

      <rect x={20} y={160} width={120} height={100} rx={18} fill="#EEF1F4" stroke="#141A2B" strokeWidth={2} />
      <rect x={34} y={176} width={92} height={10} rx={5} fill="#C9D0DB" />
      <rect x={34} y={194} width={60} height={10} rx={5} fill="#C9D0DB" />
      <rect x={34} y={220} width={92} height={24} rx={12} fill="#2448E8" />
      <text x={80} y={285} textAnchor="middle" fontFamily={FONT_BODY} fontSize={14} fontWeight={600} fill="#141A2B">
        React app
      </text>

      <circle cx={255} cy={210} r={45} fill="#2448E8" />
      <circle cx={255} cy={210} r={56} fill="none" stroke="#2448E8" strokeOpacity={0.25} strokeWidth={2} className="js-dash" />
      <text x={255} y={206} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize={20} fontWeight={800} fill="#FFFFFF">
        Go
      </text>
      <text x={255} y={226} textAnchor="middle" fontFamily={FONT_BODY} fontSize={12} fill="#DCE3FF">
        API
      </text>

      <text x={400} y={70} textAnchor="middle" fontFamily={FONT_BODY} fontSize={12} fill="#5B6478">
        worker pool
      </text>
      <g fontFamily={FONT_BODY} fontSize={12} fontWeight={600} fill="#141A2B">
        {workers.map((w) => (
          <g key={w.label}>
            <rect x={360} y={w.y} width={80} height={36} rx={10} fill="#FFFFFF" stroke="#141A2B" strokeWidth={1.5} />
            <text x={400} y={w.y + 22} textAnchor="middle">
              {w.label}
            </text>
          </g>
        ))}
        {stores.map((s) => (
          <g key={s.label}>
            <rect x={480} y={s.y} width={70} height={36} rx={18} fill="#FFF3DD" stroke="#F2A93B" strokeWidth={1.5} />
            <text x={515} y={s.y + 22} textAnchor="middle">
              {s.label}
            </text>
          </g>
        ))}
      </g>

      <g fill="#F2A93B" className="js-motion">
        {dots.map((d, i) => (
          <circle key={i} r={d.r}>
            <animateMotion dur={d.dur} begin={d.begin} repeatCount="indefinite">
              <mpath href={`#${d.path}`} />
            </animateMotion>
          </circle>
        ))}
      </g>
    </svg>
  )
}

export function EquitywalaArt({ className }: { className?: string }) {
  const bars = [
    { x: 40, y: 130, h: 40 },
    { x: 74, y: 112, h: 58 },
    { x: 108, y: 120, h: 50 },
    { x: 142, y: 96, h: 74 },
    { x: 176, y: 84, h: 86 },
  ]
  return (
    <svg aria-hidden="true" viewBox="0 0 320 200" className={className}>
      <rect x={10} y={10} width={300} height={180} rx={18} fill="#1A36BF" />
      <rect x={30} y={30} width={120} height={12} rx={6} fill="#DCE3FF" />
      <rect x={30} y={52} width={80} height={8} rx={4} fill="#7E93F2" />
      <g fill="#F2A93B">
        {bars.map((b, i) => (
          <rect key={i} x={b.x} y={b.y} width={22} height={b.h} rx={4}>
            <animate
              attributeName="height"
              values={`${b.h};${b.h - 12};${b.h}`}
              dur={`${2.4 + i * 0.3}s`}
              repeatCount="indefinite"
            />
            <animate
              attributeName="y"
              values={`${b.y};${b.y + 12};${b.y}`}
              dur={`${2.4 + i * 0.3}s`}
              repeatCount="indefinite"
            />
          </rect>
        ))}
      </g>
      <rect x={216} y={30} width={76} height={140} rx={12} fill="#FFFFFF" />
      <rect x={228} y={44} width={52} height={8} rx={4} fill="#C9D0DB" />
      <rect x={228} y={62} width={40} height={8} rx={4} fill="#C9D0DB" />
      <circle cx={254} cy={112} r={20} fill="none" stroke="#1F9D55" strokeWidth={5} />
      <path d="M245 112l6 6 12-12" fill="none" stroke="#1F9D55" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      <rect x={228} y={146} width={52} height={12} rx={6} fill="#2448E8" />
    </svg>
  )
}

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 300 120" className="block h-auto w-full">
      <rect width={300} height={120} rx={16} fill="#EEF1F4" />
      {children}
    </svg>
  )
}

export function PhoenixArt() {
  return (
    <Frame>
      <g>
        <circle cx={70} cy={60} r={34} fill="none" stroke="#2448E8" strokeWidth={3} />
        <path
          d="M36 60h68M70 26c-14 18-14 50 0 68M70 26c14 18 14 50 0 68"
          fill="none"
          stroke="#2448E8"
          strokeWidth={2}
        />
      </g>
      <circle r={4} fill="#F2A93B" className="js-motion">
        <animateMotion dur="5s" repeatCount="indefinite" path="M70 26 a34 34 0 1 1 -0.1 0" />
      </circle>
      <rect x={130} y={36} width={140} height={18} rx={9} fill="#141A2B" />
      <text x={200} y={49} textAnchor="middle" fontFamily={FONT_BODY} fontSize={11} fontWeight={600} fill="#FFFFFF">
        LEI 335800XXXXXXXXXXXX
      </text>
      <rect x={130} y={66} width={90} height={12} rx={6} fill="#C9D0DB" />
      <rect x={130} y={86} width={56} height={12} rx={6} fill="#DCE3FF" />
    </Frame>
  )
}

export function MeekoArt() {
  return (
    <Frame>
      <g fill="none" stroke="#141A2B" strokeWidth={2}>
        <path d="M150 38v16M150 54H80v14M150 54h70v14M80 82v8M60 90h40M220 82v8M200 90h40" />
      </g>
      <rect x={120} y={16} width={60} height={22} rx={11} fill="#2448E8" />
      <rect x={50} y={68} width={60} height={16} rx={8} fill="#FFFFFF" stroke="#141A2B" strokeWidth={1.5} />
      <rect x={190} y={68} width={60} height={16} rx={8} fill="#FFFFFF" stroke="#141A2B" strokeWidth={1.5} />
      <g fill="#F2A93B">
        {[60, 100, 200, 240].map((cx, i) => (
          <circle key={cx} cx={cx} cy={98} r={6}>
            <animate
              attributeName="r"
              values="6;7.5;6"
              dur="2.4s"
              begin={`${i * 0.4}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}
      </g>
    </Frame>
  )
}

export function ScoutArt() {
  const rows = [
    { y: 26, name: "Supplier A", score: 92, color: "#1F9D55" },
    { y: 52, name: "Supplier B", score: 71, color: "#B26A00" },
    { y: 78, name: "Supplier C", score: 48, color: "#5B6478" },
  ]
  return (
    <Frame>
      <circle cx={80} cy={60} r={40} fill="none" stroke="#C9D0DB" strokeWidth={2} />
      <circle cx={80} cy={60} r={24} fill="none" stroke="#C9D0DB" strokeWidth={2} />
      <path d="M80 60 L112 36" stroke="#2448E8" strokeWidth={3} strokeLinecap="round">
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 80 60"
          to="360 80 60"
          dur="4s"
          repeatCount="indefinite"
        />
      </path>
      <g fill="#F2A93B">
        <circle cx={104} cy={44} r={5} />
        <circle cx={62} cy={40} r={4} />
        <circle cx={94} cy={84} r={4} />
      </g>
      <g fontFamily={FONT_BODY} fontSize={11} fontWeight={600}>
        {rows.map((r) => (
          <g key={r.name}>
            <rect x={146} y={r.y} width={124} height={20} rx={10} fill="#FFFFFF" />
            <text x={156} y={r.y + 14} fill="#141A2B">
              {r.name}
            </text>
            <text x={262} y={r.y + 14} textAnchor="end" fill={r.color}>
              {r.score}
            </text>
          </g>
        ))}
      </g>
    </Frame>
  )
}

export function PitstopArt() {
  return (
    <Frame>
      <rect x={112} y={10} width={76} height={100} rx={14} fill="#141A2B" />
      <rect x={120} y={22} width={60} height={78} rx={6} fill="#FFFFFF" />
      <rect x={128} y={32} width={30} height={6} rx={3} fill="#C9D0DB" />
      <g>
        <animateTransform
          attributeName="transform"
          type="translate"
          values="-4 0;4 0;-4 0"
          dur="3s"
          repeatCount="indefinite"
        />
        <path d="M130 70h40l-4-10h-32z" fill="#2448E8" />
        <circle cx={138} cy={72} r={5} fill="#141A2B" />
        <circle cx={162} cy={72} r={5} fill="#141A2B" />
      </g>
      <rect x={128} y={84} width={44} height={10} rx={5} fill="#F2A93B" />
      <g fill="none" stroke="#C9D0DB" strokeWidth={2} strokeLinecap="round">
        <path d="M60 60h30M56 74h26M210 60h30M218 74h26" />
      </g>
    </Frame>
  )
}

export function CodeArt() {
  return (
    <Frame>
      <rect x={60} y={16} width={180} height={88} rx={12} fill="#FFFFFF" stroke="#141A2B" strokeWidth={1.5} />
      <g fill="#C9D0DB">
        <circle cx={76} cy={30} r={4} />
        <circle cx={90} cy={30} r={4} />
        <circle cx={104} cy={30} r={4} />
      </g>
      <rect x={76} y={48} width={70} height={8} rx={4} fill="#2448E8" />
      <rect x={154} y={48} width={50} height={8} rx={4} fill="#C9D0DB" />
      <rect x={92} y={64} width={90} height={8} rx={4} fill="#C9D0DB" />
      <rect x={92} y={80} width={46} height={8} rx={4} fill="#F2A93B" />
      <rect x={144} y={80} width={8} height={8} rx={2} fill="#141A2B">
        <animate attributeName="opacity" values="1;0;1" dur="1.2s" repeatCount="indefinite" />
      </rect>
    </Frame>
  )
}

/** The illustration for a project card, with a generic code window as fallback. */
export function ProjectArt({ slug }: { slug: string }) {
  switch (slug) {
    case "phoenix-lei-portal":
      return <PhoenixArt />
    case "meeko-go":
      return <MeekoArt />
    case "supplierscout":
      return <ScoutArt />
    case "pitstop":
      return <PitstopArt />
    case "ssit-equitywala":
      return <EquitywalaArt className="block h-auto w-full" />
    default:
      return <CodeArt />
  }
}
