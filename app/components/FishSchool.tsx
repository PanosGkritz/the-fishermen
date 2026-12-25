// Το κοπάδι από το reel: κολυμπάει ασταμάτητα προς τα δεξιά, ένα ψάρι ξεχωρίζει.
const lanes = [
  { seconds: 58, fish: [[20, 34], [150, 40], [262, 26], [398, 28], [520, 34], [668, 30], [800, 38], [930, 24], [1066, 34]] },
  { seconds: 48, fish: [[84, 104], [208, 116], [338, 98], [460, 110], [600, 102], [742, 106], [872, 96], [1000, 112], [1122, 100]] },
  { seconds: 66, fish: [[30, 176], [140, 186], [276, 170], [404, 182], [536, 174], [676, 186], [806, 172], [946, 184], [1072, 172]] },
]

const width = 1210
const shape = 'M0 0 15 9C24 0 34-3 44-3 58-3 68 4 74 11 68 18 58 25 44 25 34 25 24 22 15 13L0 22Z'

export function FishSchool({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`aspect-[1210/222] overflow-hidden ${className}`}>
      {lanes.map(({ seconds, fish }, lane) => (
        // Στη μεσαία σειρά τα ψάρια σβήνουν απαλά γύρω από το κίτρινο, για να μην μπλέκονται.
        <div
          key={seconds}
          className={`absolute inset-0 ${
            lane === 1
              ? 'mask-[linear-gradient(to_right,#000_36%,transparent_43%,transparent_57%,#000_64%)]'
              : ''
          }`}
        >
          {/* Κάθε σειρά είναι διπλή: όταν προχωρήσει κατά το μισό της, ξαναρχίζει χωρίς να φαίνεται. */}
          <svg
            viewBox={`0 0 ${2 * width} 222`}
            className="fish-lane h-full w-[200%] max-w-none"
            style={{ animationDuration: `${seconds}s` }}
          >
            <g fill="none" stroke="#4a5a78" strokeWidth="1.6" strokeLinejoin="round">
              {[...fish, ...fish.map(([x, y]) => [x + width, y])].map(([x, y]) => (
                <g key={x} transform={`translate(${x} ${y})`}>
                  <path d={shape} />
                  <circle cx="60" cy="8" r="1.2" />
                </g>
              ))}
            </g>
          </svg>
        </div>
      ))}
      <svg viewBox="0 0 1210 222" className="fish-catch absolute inset-0 h-full w-full">
        <g transform="translate(548 90) scale(1.55)">
          <path d={shape} className="fill-catch" />
          <circle cx="60" cy="8" r="2" className="fill-navy" />
        </g>
      </svg>
    </div>
  )
}
