const COMETAS = [
  { y: 60, inicio: 1 },
  { y: 260, inicio: 10 },
]

/** Camada por cima da página com dois cometas e um satélite, bem espaçados. */
export default function Cometas() {
  return (
    <svg
      viewBox="0 0 1200 900"
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 z-[2] h-[1000px] w-full"
    >
      <linearGradient id="cauda">
        <stop offset="0" stopColor="#fff" />
        <stop offset=".3" stopColor="#2de2e6" />
        <stop offset="1" stopColor="#2de2e6" stopOpacity="0" />
      </linearGradient>

      {COMETAS.map((c) => (
        <g key={c.y} opacity="0">
          <animate
            attributeName="opacity"
            values="0;.9;.9;0;0"
            keyTimes="0;.05;.3;.36;1"
            dur="18s"
            begin={`${c.inicio}s`}
            repeatCount="indefinite"
          />
          <animateTransform
            attributeName="transform"
            type="translate"
            values={`1350 ${c.y};-250 ${c.y + 580};-250 ${c.y + 580}`}
            keyTimes="0;.36;1"
            dur="18s"
            begin={`${c.inicio}s`}
            repeatCount="indefinite"
          />
          <g transform="rotate(-20)">
            <path d="M0 0L200 -2.5V2.5Z" fill="url(#cauda)" />
            <circle r="4" fill="#fff" />
          </g>
        </g>
      ))}

      {/* Satélite */}
      <g>
        <animateTransform
          attributeName="transform"
          type="translate"
          values="-80 130;1300 40;1300 40"
          keyTimes="0;.75;1"
          dur="36s"
          begin="3s"
          repeatCount="indefinite"
        />
        <g stroke="#cfd6ff" strokeWidth="2" fill="#3d4fb0">
          <rect x="-32" y="-7" width="22" height="14" />
          <rect x="10" y="-7" width="22" height="14" />
          <rect x="-7" y="-9" width="14" height="18" fill="#cfd6ff" />
          <path d="M-10 0H10M0 -9V-18" />
        </g>
        <circle cy="-20" r="3" fill="#ff2e88">
          <animate attributeName="opacity" values="1;0;1" keyTimes="0;.5;1" dur="1.5s" repeatCount="indefinite" />
        </circle>
      </g>
    </svg>
  )
}
