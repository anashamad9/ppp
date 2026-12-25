import styles from "./program-details.module.css"

function Signal({ x, y, radius = 3 }: { x: number; y: number; radius?: number }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke="none" fill="var(--signal)">
      <circle r={radius * 2.6} opacity=".14" />
      <circle r={radius + 1.3} fill="var(--paper)" />
      <circle r={radius} />
    </g>
  )
}

export function BrainGlobe() {
  return (
    <div aria-hidden="true" className={styles.globe}>
      <svg viewBox="0 0 312 240" fill="none" stroke="currentColor" className="absolute inset-0 size-full">
        <g className="hidden sm:block">
          {[false, true].map((flip) => (
            <g key={String(flip)} transform={flip ? "translate(312 0) scale(-1 1)" : undefined}>
              <path opacity=".28" d="M6 40C42 40 35 74 72 74M6 120H56M6 200C42 200 35 166 72 166" />
              <g fill="currentColor" stroke="none" opacity=".38">
                <circle cx="6" cy="40" r="2.6" />
                <circle cx="6" cy="120" r="2.6" />
                <circle cx="6" cy="200" r="2.6" />
              </g>
            </g>
          ))}
          <Signal x={6} y={200} />
          <Signal x={306} y={120} />
        </g>
        <g opacity=".22" strokeWidth=".85">
          <circle cx="156" cy="120" r="108" strokeDasharray="1 4" />
          <ellipse cx="156" cy="120" rx="130" ry="41" transform="rotate(-23 156 120)" />
        </g>
      </svg>
      <div className={styles.earth} />
      <svg viewBox="0 0 312 240" className="absolute inset-0 size-full" fill="none">
        <g stroke="var(--signal)" strokeWidth="1.1">
          <path d="M130 70Q162 53 172 102Q209 56 228 101M172 102Q119 59 96 121" />
          <path d="M172 102Q184 170 144 194M172 102Q200 78 184 62" strokeDasharray="2 3" />
        </g>
        <g transform="rotate(-23 156 120)">
          <path d="M26 120a130 41 0 0 0 260 0" stroke="var(--paper)" strokeWidth="3" />
          <path d="M26 120a130 41 0 0 0 260 0" stroke="currentColor" strokeOpacity=".52" strokeWidth=".8" />
          <Signal x={61} y={148} radius={2.7} />
        </g>
        <Signal x={172} y={102} radius={4.2} />
        <Signal x={130} y={70} radius={2.5} />
        <Signal x={228} y={101} radius={2.5} />
        <Signal x={96} y={121} radius={2.5} />
        <Signal x={144} y={194} radius={2.5} />
        <Signal x={184} y={62} radius={2} />
      </svg>
    </div>
  )
}

function Learn() {
  return (
    <g className="rtl:origin-center rtl:-scale-x-100">
      {[[9, 10], [29, 16], [55, 24], [89, 34], [133, 46]].map(([x, size], index) => (
        <rect
          key={size}
          x={x}
          y={67 - size}
          width={size}
          height={size}
          rx={size / 5}
          strokeOpacity={0.25 + index * 0.08}
        />
      ))}
      <Signal x={156} y={44} radius={3.6} />
    </g>
  )
}

function Operate() {
  return (
    <>
      <path d="M14 16C60 16 50 44 94 44S128 16 174 16M14 72C60 72 50 44 94 44S128 72 174 72" strokeOpacity=".25" />
      <path d="M14 44H174" strokeOpacity=".5" />
      {[14, 174].map((x) => (
        <g key={x} fill="var(--paper)" strokeOpacity=".5">
          <circle cx={x} cy="16" r="3.5" />
          <circle cx={x} cy="44" r="3.5" />
          <circle cx={x} cy="72" r="3.5" />
        </g>
      ))}
      <Signal x={94} y={44} radius={3.6} />
    </>
  )
}

function Enhance() {
  return (
    <>
      <path d="M94 44C69 17 56 14 46 14a30 30 0 0 0 0 60C56 74 69 71 94 44S132 14 142 14a30 30 0 0 1 0 60C132 74 119 71 94 44Z" strokeOpacity=".24" />
      <path d="M46 74C56 74 69 71 94 44S132 14 142 14" strokeOpacity=".55" />
      <Signal x={94} y={44} radius={3.6} />
    </>
  )
}

const illustrations = { learn: Learn, operate: Operate, enhance: Enhance }

export function PhaseIllustration({ visual }: { visual: keyof typeof illustrations }) {
  const Illustration = illustrations[visual]
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 188 88"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      className={styles.phase}
    >
      <Illustration />
    </svg>
  )
}
