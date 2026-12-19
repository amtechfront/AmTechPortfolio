/** Criaturas marinhas ("bicho doido") que nadam pela camada do oceano.
 * Anima apenas transform/opacity (compositor-friendly) e respeita prefers-reduced-motion. */
export default function CriaturasMarinhas() {
  const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden" aria-label="Criaturas marinhas">
      {/* Peixe grande nadando da esquerda pra direita */}
      <svg
        viewBox="0 0 120 70"
        className={`absolute top-[35%] left-[-12%] w-[220px] h-[130px] filter drop-shadow-[0_0_12px_rgba(45,226,230,.4)] ${reduzido ? '' : 'animate-[nada_6s_ease-in-out_infinite]'}`}
        style={{ animationDelay: '0s' }}
      >
        <defs>
          <linearGradient id="peixeGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2de2e6" />
            <stop offset="100%" stopColor="#1a1048" />
          </linearGradient>
        </defs>
        <path
          d="M10 35 Q40 10 110 35 Q40 60 10 35 Z"
          fill="url(#peixeGrad)"
          stroke="#2de2e6"
          strokeWidth="2"
        />
        <circle cx="20" cy="35" r="4" fill="#fff" />
        <circle cx="20" cy="35" r="1.5" fill="#160b2e" />
        <path d="M100 30 Q110 35 100 40" stroke="#ff2e88" strokeWidth="2" fill="none" />
        {/* Nadadeira */}
        <path d="M50 25 Q60 15 70 30" stroke="#2de2e6" strokeWidth="3" fill="none" />
        <animateTransform
          attributeName="transform"
          type="translate"
          values="-140 35;130 35;130 35"
          dur="10s"
          repeatCount="indefinite"
        />
      </svg>

      {/* Peixe médio nadando da direita pra esquerda */}
      <svg
        viewBox="0 0 100 60"
        className={`absolute bottom-[30%] right-[-10%] w-[160px] h-[90px] filter drop-shadow-[0_0_10px_rgba(255,46,136,.4)] ${reduzido ? '' : 'animate-[nadaVolta_5s_ease-in-out_infinite]'}`}
        style={{ animationDelay: '2s' }}
      >
        <defs>
          <linearGradient id="peixe2Grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ff2e88" />
            <stop offset="100%" stopColor="#1a1048" />
          </linearGradient>
        </defs>
        <path
          d="M90 30 Q60 10 0 30 Q60 50 90 30 Z"
          fill="url(#peixe2Grad)"
          stroke="#ff2e88"
          strokeWidth="2"
        />
        <circle cx="80" cy="30" r="3" fill="#fff" />
        <circle cx="80" cy="30" r="1.5" fill="#160b2e" />
        <path d="M10 25 Q0 30 10 35" stroke="#ffd23f" strokeWidth="2" fill="none" />
        <animateTransform
          attributeName="transform"
          type="translate"
          values="140 30;-110 30;-110 30"
          dur="7s"
          repeatCount="indefinite"
        />
      </svg>

      {/* Polvo flutuando no canto inferior esquerdo */}
      <svg
        viewBox="0 0 80 80"
        className={`absolute bottom-[20%] left-[8%] w-[140px] h-[140px] filter drop-shadow-[0_0_14px_rgba(45,226,230,.35)] ${reduzido ? '' : 'animate-flutua'}`}
        style={{ animationDelay: '1s', animationDuration: '9s' }}
      >
        <defs>
          <radialGradient id="polvoGrad" cx="50%" cy="40%" r="50%">
            <stop offset="0%" stopColor="#8a6bff" />
            <stop offset="100%" stopColor="#1a1048" />
          </radialGradient>
        </defs>
        <circle cx="40" cy="40" r="22" fill="url(#polvoGrad)" stroke="#8a6bff" strokeWidth="2" />
        {/* Tentáculos */}
        <g stroke="#8a6bff" strokeWidth="5" strokeLinecap="round" fill="none">
          <path d="M22 52 Q20 70 18 80" />
          <path d="M30 55 Q28 72 26 82" />
          <path d="M38 60 Q36 75 34 84" />
          <path d="M46 60 Q44 75 46 84" />
          <path d="M54 55 Q52 72 54 82" />
          <path d="M62 52 Q60 70 62 80" />
        </g>
        <circle cx="34" cy="34" r="3" fill="#fff" />
        <circle cx="46" cy="34" r="3" fill="#fff" />
        <circle cx="34" cy="34" r="1" fill="#160b2e" />
        <circle cx="46" cy="34" r="1" fill="#160b2e" />
        <path d="M34 46 Q40 50 46 46" stroke="#160b2e" strokeWidth="2" fill="none" />
      </svg>
    </div>
  )
}
