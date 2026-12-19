/** Zona Abissal e Fossas (-1.000m a -11.000m).
 * Preto/roxo quase absoluto, fendas de rocha vulcânica, fontes hidrotermais
 * com fumaça/bolhas quentes (laranja/vermelho sutil), peixe-diabo com isca amarela,
 * lula-gigante, tubarão-cobra e vermes tubulares. Pixel art retro. */
export default function Abissal() {
  return (
    <div className="relative overflow-hidden">
      <svg
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMin slice"
        aria-hidden="true"
        className="absolute left-0 top-0 w-full h-full block"
      >
        <defs>
          <linearGradient id="abiAgua" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#120a30" />
            <stop offset=".6" stopColor="#0a0620" />
            <stop offset="1" stopColor="#05020f" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1200" height="700" fill="url(#abiAgua)" />

        {/* Fendas estreitas de rocha vulcânica nas paredes */}
        <g stroke="#2a1456" strokeWidth="4" strokeLinejoin="round" fill="none">
          {[-40, 300, 860, 1180].map((x) => (
            <path key={x} d={`M${x} 0L${x + 14} 700L${x + 28} 0`} opacity=".5" />
          ))}
        </g>

        {/* Fontes hidrotermais — fumaça e bolhas quentes (laranja/vermelho sutil no fundo) */}
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${460 + i * 120}, 520)`}>
            <circle cx="0" cy="0" r="6" fill="#ff7a1a" opacity="0">
              <animateTransform
                attributeName="transform"
                type="translate"
                values="0 0;0 -200"
                dur="3s"
                begin={`-${i * 1}s`}
                repeatCount="indefinite"
              />
              <animate attributeName="opacity" values=".7;0" dur="3s" begin={`-${i * 1}s`} repeatCount="indefinite" />
            </circle>
            <path d="M-4 0Q0 -10 4 0" stroke="#ff7a1a" strokeWidth="2" opacity=".4" />
          </g>
        ))}

        {/* Peixe-diabo / anglerfish com isca luminosa amarela na cabeça */}
        <g transform="translate(240, 380)" stroke="#0d0620" strokeWidth="3" strokeLinejoin="round">
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0 0;0 10;0 0"
            dur="2s"
            repeatCount="indefinite"
          />
          <ellipse cx="0" cy="0" rx="30" ry="14" fill="#0a0620" />
          <path d="M-30 0Q-10 -26 10 0Q-10 26 -30 0Z" fill="#120a30" />
          <circle cx="-20" cy="-6" r="5" fill="#fff" />
          <path d="M-20 -16Q-34 -34 -20 -46" stroke="#ffd23f" strokeWidth="3" fill="none" />
          <circle cx="-20" cy="-46" r="4" fill="#ffd23f">
            <animate attributeName="opacity" values=".6;1;.6" dur="1.2s" repeatCount="indefinite" />
          </circle>
          <circle cx="-10" cy="-4" r="2.5" fill="#0d0620" />
          <circle cx="4" cy="-4" r="2.5" fill="#0d0620" />
        </g>

        {/* Lula-gigante */}
        <g transform="translate(820, 340)" stroke="#0d0620" strokeWidth="3" strokeLinejoin="round">
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0 0;0 14;0 0"
            dur="2.6s"
            repeatCount="indefinite"
          />
          <ellipse cx="0" cy="0" rx="34" ry="20" fill="#120a30" />
          <circle cx="0" cy="0" r="16" fill="#e9e4f5" />
          {[-14, -6, 0, 6, 14].map((x, i) => (
            <path key={i} d={`M${x} 0Q${x + 8} 30 ${x} 60`} stroke="#ff2e88" strokeWidth="4" fill="none" />
          ))}
        </g>

        {/* Tubarão-cobra / peixe-víbora */}
        <g transform="translate(1020, 500)" stroke="#0d0620" strokeWidth="3" strokeLinejoin="round">
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0 0;0 -8;0 0"
            dur="1.6s"
            repeatCount="indefinite"
          />
          <path d="M0 8Q40 -32 80 8Q40 48 0 8Z" fill="#0a0620" />
          <path d="M0 8Q20 -16 40 8Q20 32 0 8Z" fill="#120a30" />
          <circle cx="72" cy="6" r="2" fill="#ffd23f" />
          <path d="M80 8L92 0L92 16L80 8Z" fill="#0a0620" />
        </g>

        {/* Vermes tubulares perto das fontes hidrotermais */}
        <g transform="translate(540, 600)">
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M${i * 16} 600Q${i * 16 + 6} 500 ${i * 16} 400`}
              stroke="#ff7a1a"
              strokeWidth="5"
              fill="none"
              opacity=".7"
            >
              <animate attributeName="opacity" values=".4;1;.4" dur="2s" begin={`-${i * 0.7}s`} repeatCount="indefinite" />
            </path>
          ))}
        </g>
      </svg>

      <div className="relative z-10 mx-auto flex max-w-[1120px] flex-col gap-8 px-6 pb-32 pt-32">
        <h2 className="font-pixel text-[56px] leading-none text-[#d9ccf5] [text-shadow:4px_4px_0_#0d0620]">
          FOSSA ABISSAL
        </h2>
        <p className="max-w-[600px] text-[22px] leading-normal text-[#ffd23f] [text-shadow:2px_2px_0_#0d0620]">
          Escuridão total. Fontes hidrotermais, peixe-diabo com isca amarela e vermes tubulares.
        </p>
      </div>
    </div>
  )
}
