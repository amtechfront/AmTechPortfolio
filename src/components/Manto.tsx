/** Crosta e Manto (-11 km a -2.900 km).
 * Transição das rochas do fundo da fossa para camadas sólidas de terra,
 * rocha escura e veios de lava/magma incandescente (laranja e vermelho vibrante
 * em pixel art). */
export default function Manto() {
  return (
    <div className="relative overflow-hidden">
      <svg
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMin slice"
        aria-hidden="true"
        className="absolute left-0 top-0 w-full h-full block"
      >
        <defs>
          <linearGradient id="manRocha" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2a1a10" />
            <stop offset=".4" stopColor="#1a1208" />
            <stop offset="1" stopColor="#0f0a04" />
          </linearGradient>
        </defs>

        {/* Camadas de rocha da crosta */}
        <g fill="#2a1a10" stroke="#0d0620" strokeWidth="5" strokeLinejoin="round">
          <path d="M0 180Q300 140 600 180T1200 180V700H0Z" opacity=".95" />
          <path d="M0 340Q300 300 600 340T1200 340V700H0Z" opacity=".8" />
          <path d="M0 500Q300 460 600 500T1200 500V700H0Z" opacity=".65" />
        </g>

        {/* Veios de lava / magma incandescente (pixel art) */}
        <g stroke="#ffd23f" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none">
          {[-60, 260, 620, 980].map((x) => (
            <path key={x} d={`M${x} 200Q${x + 30} 380 ${x + 10} 700`} opacity=".7">
              <animate attributeName="opacity" values=".5;1;.5" dur="2s" repeatCount="indefinite" />
            </path>
          ))}
        </g>
        <g stroke="#ff2e88" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity=".85">
          {[-60, 260, 620, 980].map((x) => (
            <path key={x} d={`M${x + 6} 210Q${x + 36} 390 ${x + 16} 700`} >
              <animate attributeName="opacity" values=".4;1;.4" dur="1.6s" begin=".4s" repeatCount="indefinite" />
            </path>
          ))}
        </g>

        {/* Bolhas de magma subindo */}
        {[0, 1, 2, 3].map((i) => (
          <circle
            key={i}
            cx={180 + i * 220}
            cy={620}
            r={10 + i * 3}
            fill="#ff7a1a"
            opacity="0"
          >
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0 0;0 -560"
              dur="4s"
              begin={`-${i * 1}s`}
              repeatCount="indefinite"
            />
            <animate attributeName="opacity" values="0;.85;.85;0" dur="4s" begin={`-${i * 1}s`} repeatCount="indefinite" />
          </circle>
        ))}

        {/* Linhas de fissura brilhando */}
        <g stroke="#ffd23f" strokeWidth="3" strokeLinecap="round" opacity=".6">
          <path d="M200 180L240 260L200 340L240 420L200 500" />
          <path d="M900 180L860 260L900 340L860 420L900 500" />
          {[
            ['200 180', '240 260', '200 340', '240 420', '200 500'],
            ['900 180', '860 260', '900 340', '860 420', '900 500'],
          ].map((pts, i) => (
            <path key={i} d={`M${pts.join('L')}`}>
              <animate attributeName="opacity" values=".3;1;.3" dur="3s" begin={`${i * 1.2}s`} repeatCount="indefinite" />
            </path>
          ))}
        </g>
      </svg>

      <div className="relative z-10 mx-auto flex max-w-[1120px] flex-col gap-8 px-6 pb-32 pt-32">
        <h2 className="font-pixel text-[56px] leading-none text-[#d9ccf5] [text-shadow:4px_4px_0_#0d0620]">
          MANTO E CROSTA
        </h2>
        <p className="max-w-[600px] text-[22px] leading-normal text-[#ffd23f] [text-shadow:2px_2px_0_#0d0620]">
          Rocha escura e veios de lava incandescente. A transição do oceano para o núcleo.
        </p>
      </div>
    </div>
  )
}
