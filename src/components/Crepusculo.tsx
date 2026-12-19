/** Zona do Crepúsculo (-200m a -1.000m).
 * Azul índigo escuro, luz solar quase sumindo, neve marinha flutuando,
 * águas-vivas bioluminescentes, lula e peixe-lanterna. Pixel art retro. */
export default function Crepusculo() {
  return (
    <div className="relative overflow-hidden">
      <svg
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMin slice"
        aria-hidden="true"
        className="absolute left-0 top-0 w-full h-full block"
      >
        <defs>
          <linearGradient id="crepAgua" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6a2478" />
            <stop offset=".5" stopColor="#2a1456" />
            <stop offset="1" stopColor="#120a30" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1200" height="700" fill="url(#crepAgua)" />

        {/* Neve marinha flutuando (partículas descendentes) */}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((i) => (
          <circle
            key={i}
            cx={(i * 137) % 1200}
            cy={(i * 91) % 700}
            r={0.8 + (i % 2)}
            fill="#fff"
            opacity="0.6"
          >
            <animateTransform
              attributeName="transform"
              type="translate"
              values={`0 0;${(i % 3 - 1) * 20} 700`}
              dur={`${10 + i * 3}s`}
              begin={`-${i * 0.5}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}

        {/* Águas-vivas bioluminescentes (ciano/magenta) */}
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${200 + i * 350}, ${260 + i * 120})`}>
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0 0;0 40;0 0"
              dur={`${4 + i * 1.5}s`}
              repeatCount="indefinite"
            />
            <ellipse cx="0" cy="0" rx="22" ry="14" fill="#2de2e6" opacity=".9" />
            <ellipse cx="0" cy="0" rx="22" ry="14" fill="#ff2e88" opacity=".35" />
            <path d="M-22 0Q-14 20 0 0Q14 20 22 0" stroke="#ff2e88" strokeWidth="3" fill="none" />
            <path d="M-22 0Q-14 -20 0 0Q14 -20 22 0" stroke="#2de2e6" strokeWidth="3" fill="none" />
            {[0, 1, 2, 3].map((t) => (
              <Brilho key={t} x={t * 11 - 16} y={8} />
            ))}
          </g>
        ))}

        {/* Lula (pixel art) */}
        <g transform="translate(920, 420)" stroke="#0d0620" strokeWidth="3" strokeLinejoin="round">
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0 0;0 10;0 0"
            dur="2.2s"
            repeatCount="indefinite"
          />
          <ellipse cx="0" cy="0" rx="26" ry="16" fill="#ff2e88" />
          <circle cx="0" cy="0" r="14" fill="#e9e4f5" />
          <circle cx="-6" cy="-4" r="2" fill="#0d0620" />
          <circle cx="6" cy="-4" r="2" fill="#0d0620" />
          {[-10, -4, 0, 4, 10].map((x, i) => (
            <path key={i} d={`M${x} 0Q${x + 6} 24 ${x} 48`} stroke="#ff2e88" strokeWidth="4" fill="none" />
          ))}
        </g>

        {/* Peixe-lanterna (com isca luminosa) */}
        <g transform="translate(140, 540)" stroke="#0d0620" strokeWidth="3" strokeLinejoin="round">
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0 0;0 -6;0 0"
            dur="1.8s"
            repeatCount="indefinite"
          />
          <ellipse cx="0" cy="0" rx="20" ry="12" fill="#120a30" />
          <circle cx="-14" cy="-2" r="6" fill="#fff" />
          <circle cx="-14" cy="-2" r="2" fill="#ffd23f" />
          <animate attributeName="r" values="6;8;6" dur="1.2s" repeatCount="indefinite" />
          <path d="M-14 -10Q-26 -20 -20 -32" stroke="#2de2e6" strokeWidth="3" fill="none" />
          <circle cx="-20" cy="-32" r="3" fill="#ffd23f" />
        </g>
      </svg>

      <div className="relative z-10 mx-auto flex max-w-[1120px] flex-col gap-8 px-6 pb-32 pt-32">
        <h2 className="font-pixel text-[56px] leading-none text-[#d9ccf5] [text-shadow:4px_4px_0_#0d0620]">
          ZONA DO CREPÚSCULO
        </h2>
        <p className="max-w-[600px] text-[22px] leading-normal text-[#ff2e88] [text-shadow:2px_2px_0_#0d0620]">
          Luz solar quase sumindo. Neve marinha flutua entre águas-vivas e peixe-lanterna.
        </p>
      </div>
    </div>
  )
}

/** Brilho de quatro pontas (água-viva). */
function Brilho({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <animateTransform attributeName="transform" type="scale" values=".5;1;.5" dur="1.2s" repeatCount="indefinite" />
      <path d="M0 -6Q1 -1.5 6 0Q1 1.5 0 6Q-1 1.5 -6 0Q-1 -1.5 0 -6Z" fill="#fff" />
    </g>
  )
}
