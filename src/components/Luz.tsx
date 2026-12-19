/** Zona da Luz — superfície do oceano (0m a -200m).
 * Azul ciano/turquesa escurecendo para azul royal, raios de luz solar,
 * bolhas subindo, cardume de peixes, tartaruga e golfinho. Pixel art retro. */
export default function Luz() {
  return (
    <div className="relative overflow-hidden">
      <svg
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMin slice"
        aria-hidden="true"
        className="absolute left-0 top-0 w-full h-full block"
      >
        <defs>
          <linearGradient id="luzAgua" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2de2e6" />
            <stop offset=".45" stopColor="#2b72b8" />
            <stop offset="1" stopColor="#1d5593" />
          </linearGradient>
          <linearGradient id="luzRaios" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity=".35" />
            <stop offset="1" stopColor="#2de2e6" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Fundo da água */}
        <rect x="0" y="0" width="1200" height="700" fill="url(#luzAgua)" />

        {/* Raios de luz solar atravessando a água */}
        {[0, 1, 2, 3].map((i) => (
          <rect
            key={i}
            x={i * 300 + 100}
            y="-300"
            width="60"
            height="1400"
            fill="url(#luzRaios)"
            opacity="0"
          >
            <animate
              attributeName="opacity"
              values="0;.6;.6;0"
              dur="10s"
              begin={`${i * 2}s`}
              repeatCount="indefinite"
            />
            <animateTransform
              attributeName="transform"
              type="translate"
              values={`0 0;0 700;0 0`}
              dur="10s"
              begin={`${i * 2}s`}
              repeatCount="indefinite"
            />
          </rect>
        ))}

        {/* Bolhas subindo */}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <circle
            key={i}
            cx={120 + i * 130}
            cy={600 + i * 40}
            r={2 + (i % 3)}
            fill="#fff"
            opacity="0"
          >
            <animateTransform
              attributeName="transform"
              type="translate"
              values={`0 0;0 -700`}
              dur={`${6 + i * 2}s`}
              begin={`-${i * 0.8}s`}
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0;.8;.8;0"
              dur={`${6 + i * 2}s`}
              begin={`-${i * 0.8}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}

        {/* Cardume de peixes pequenos (pixel art) */}
        <g fill="#fff" stroke="#0d0620" strokeWidth="3" strokeLinejoin="round">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i} transform={`translate(${100 + i * 90}, ${340 + (i % 2) * 40})`}>
              <animateTransform
                attributeName="transform"
                type="translate"
                values={`0 0;40 0;0 0`}
                dur="1.2s"
                begin={`-${i * 0.15}s`}
                repeatCount="indefinite"
              />
              <path d="M0 8L20 0L20 16L0 8Z" fill="#2de2e6" />
              <path d="M20 0L34 6L20 12L20 0Z" fill="#fff" />
              <circle cx="2" cy="6" r="1.5" fill="#0d0620" />
            </g>
          ))}
        </g>

        {/* Tartaruga marinha (pixel art) */}
        <g transform="translate(860, 420)" stroke="#0d0620" strokeWidth="3" strokeLinejoin="round">
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0 0;0 8;0 0"
            dur="3s"
            repeatCount="indefinite"
          />
          <ellipse cx="0" cy="0" rx="44" ry="22" fill="#2de2e6" />
          <ellipse cx="0" cy="0" rx="16" ry="10" fill="#e9e4f5" />
          <path d="M-12 -6L-28 2L-24 14L-12 6Z" fill="#2de2e6" />
          <path d="M12 -6L28 2L24 14L12 6Z" fill="#2de2e6" />
          <path d="M-8 4L-14 16L-4 12L-8 4Z" fill="#2de2e6" />
          <path d="M8 4L14 16L4 12L8 4Z" fill="#2de2e6" />
          <circle cx="-6" cy="-4" r="2" fill="#0d0620" />
          <circle cx="6" cy="-4" r="2" fill="#0d0620" />
        </g>

        {/* Golfinho / raia (pixel art) */}
        <g transform="translate(260, 520)" stroke="#0d0620" strokeWidth="3" strokeLinejoin="round">
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0 0;0 -12;0 0"
            dur="2.5s"
            repeatCount="indefinite"
          />
          <path d="M0 10Q40 -40 80 10Q40 60 0 10Z" fill="#2de2e6" />
          <path d="M0 10Q20 -20 40 10Q20 40 0 10Z" fill="#e9e4f5" />
          <path d="M80 10L92 0L92 20L80 10Z" fill="#2de2e6" />
          <circle cx="72" cy="6" r="2" fill="#0d0620" />
        </g>
      </svg>

      <div className="relative z-10 mx-auto flex max-w-[1120px] flex-col gap-8 px-6 pb-32 pt-32">
        <h2 className="font-pixel text-[56px] leading-none text-[#d9ccf5] [text-shadow:4px_4px_0_#0d0620]">
          ZONA DA LUZ
        </h2>
        <p className="max-w-[600px] text-[22px] leading-normal text-[#2de2e6] [text-shadow:2px_2px_0_#0d0620]">
          Superfície do oceano. Cardumes, tartarugas e golfinhos sob raios de sol.
        </p>
      </div>
    </div>
  )
}
