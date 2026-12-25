const dots = [
  [22, 118], [44, 104], [38, 142], [58, 150], [78, 160], [92, 108], [98, 112], [104, 146], [112, 136], [30, 158],
]

type Place = { x: number; y: number; turn?: number }

const place = ({ x, y, turn = 0 }: Place) => `translate(${x} ${y}) rotate(${turn} 65 90)`

// Μια σελίδα report σαν σκίτσο: προφίλ, στατιστικά και χάρτης. Δεν δείχνει πραγματικό παίκτη.
function Sheet(props: Place) {
  return (
    <g transform={place(props)}>
      <rect width="130" height="180" rx="2" fill="#f3f5f9" />
      <path d="M8 8h114" stroke="#d5dbe6" strokeWidth="2" />
      <path d="M8 13v7" stroke="#ffd54a" strokeWidth="3" />
      <path d="M13 16.5h58" stroke="#0b1322" strokeWidth="5" />
      <rect x="8" y="26" width="46" height="34" fill="#c9d2e3" />
      <path d="M62 33h58" stroke="#0b1322" strokeWidth="7" />
      <path d="M62 43h46M62 49h46M62 55h46" stroke="#b6c0d4" strokeWidth="3" />
      <path
        d="M8 66h114v22H8zM8 77h114M36.5 66v22M65 66v22M93.5 66v22"
        fill="none"
        stroke="#d5dbe6"
      />
      <rect x="8" y="94" width="114" height="78" fill="#1c2c4e" />
      <path d="M65 94v78" stroke="#4a5a78" />
      {dots.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="#ffd54a" />
      ))}
    </g>
  )
}

function Cover(props: Place) {
  return (
    <g transform={place(props)}>
      <rect width="130" height="180" rx="2" fill="#060c17" stroke="#22304a" />
      <rect x="58" width="72" height="112" fill="#263656" />
      <path d="M9 11h32" stroke="#ffd54a" strokeWidth="2.5" />
      <path d="M9 92h56M9 105h44" stroke="#f3f5f9" strokeWidth="9" />
      <path d="M9 148h20M39 148h20M69 148h20" stroke="#f3f5f9" strokeWidth="10" />
    </g>
  )
}

function Phone(props: Place) {
  return (
    <g transform={place(props)}>
      <rect x="15" width="100" height="180" rx="10" fill="#1c2c4e" stroke="#ffd54a" strokeWidth="2.5" />
      <path
        d="M27 24h76v112H27zM27 80h76M50 24v16h30V24M50 136v-16h30v16"
        fill="none"
        stroke="#4a5a78"
        strokeWidth="1.5"
      />
      <circle cx="65" cy="80" r="17" fill="#ffd54a" />
      <path d="M60 71.5 74 80 60 88.5Z" fill="#0b1322" />
      <path d="M35 152h60M45 162h40" stroke="#f3f5f9" strokeWidth="4" />
    </g>
  )
}

export type PackageArtKind = 'basic' | 'pro' | 'premium' | 'video' | 'agent'

const art: Record<PackageArtKind, React.ReactNode> = {
  basic: <Sheet x={115} y={25} turn={3} />,
  pro: (
    <>
      <Sheet x={58} y={30} turn={-7} />
      <Sheet x={172} y={30} turn={7} />
      <Cover x={115} y={25} />
    </>
  ),
  premium: (
    <>
      <Sheet x={22} y={30} turn={-7} />
      <Cover x={76} y={25} />
      <Phone x={200} y={25} turn={4} />
    </>
  ),
  video: <Phone x={115} y={25} turn={-3} />,
  agent: (
    <>
      {[-2, -1, 0, 1, 2].map((step) => (
        <Cover key={step} x={115 + step * 40} y={18 + step * step * 5} turn={step * 5} />
      ))}
    </>
  ),
}

export function PackageArt({ kind }: { kind: PackageArtKind }) {
  return (
    <svg viewBox="0 0 360 235" aria-hidden="true" className="h-auto w-full max-w-[420px]">
      {art[kind]}
    </svg>
  )
}
