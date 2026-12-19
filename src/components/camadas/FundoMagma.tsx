import { rnd } from '../../lib/aleatorio'
import { CONTORNO } from '../../lib/estilo'

const RACHADURAS = Array.from({ length: 7 }, (_, i) => {
  const x0 = 6 + i * 14 + rnd(i) * 6
  let d = `M${x0} 0`
  let x = x0
  for (let k = 1; k <= 7; k++) {
    x += (rnd(i * 10 + k) - 0.5) * 7
    d += `L${x.toFixed(1)} ${(k * 12).toFixed(0)}`
  }
  return { d, dur: 2 + rnd(i + 5) * 3, ini: rnd(i + 8) * 3 }
})

const BOLHAS = Array.from({ length: 14 }, (_, i) => ({
  x: 3 + rnd(i + 70) * 94,
  t: 8 + rnd(i + 80) * 12,
  dur: 7 + rnd(i + 90) * 8,
  alt: 220 + rnd(i + 99) * 360,
}))

/** Camada do magma e núcleo: rachaduras de lava, bolhas subindo e o núcleo da Terra no fim. */
export default function FundoMagma() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg
        viewBox="0 0 100 90"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        style={{ WebkitMaskImage: 'linear-gradient(transparent, #000 22%)', maskImage: 'linear-gradient(transparent, #000 22%)' }}
      >
        <g fill="none" stroke="#ff9a2e" strokeWidth="0.7" strokeLinejoin="round" style={{ filter: 'drop-shadow(0 0 3px #ff7a1a)' }}>
          {RACHADURAS.map((r) => (
            <path key={r.d} d={r.d} vectorEffect="non-scaling-stroke" strokeWidth="3">
              <animate attributeName="opacity" values=".35;1;.35" dur={`${r.dur}s`} begin={`-${r.ini}s`} repeatCount="indefinite" />
            </path>
          ))}
        </g>
      </svg>

      {BOLHAS.map((b, i) => (
        <svg key={i} viewBox="0 0 20 20" className="absolute bottom-24" style={{ left: `${b.x}%`, width: b.t, height: b.t }}>
          <circle cx="10" cy="10" r="8.5" fill="#ffb02e" stroke="#7a1b08" strokeWidth="1.8" opacity="0">
            <animateTransform attributeName="transform" type="translate" values={`0 0;0 -${b.alt}`} dur={`${b.dur}s`} begin={`-${i * 1.7}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;.85;.6;0" dur={`${b.dur}s`} begin={`-${i * 1.7}s`} repeatCount="indefinite" />
          </circle>
        </svg>
      ))}

      {[0, 1, 2].map((i) => (
        <svg key={i} viewBox="0 0 60 60" className="absolute bottom-40" style={{ left: `${20 + i * 29}%`, width: 56 - i * 8, height: 56 - i * 8 }}>
          <g opacity="0">
            <animateTransform attributeName="transform" type="translate" values="0 0;0 -460" dur={`${16 + i * 5}s`} begin={`-${i * 6}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.8;1" dur={`${16 + i * 5}s`} begin={`-${i * 6}s`} repeatCount="indefinite" />
            <g>
              <animateTransform attributeName="transform" type="rotate" values="0 30 30;360 30 30" dur="12s" repeatCount="indefinite" />
              <polygon points="8,26 18,8 40,10 54,28 44,50 20,52" fill="#3a1a14" stroke={CONTORNO} strokeWidth="4" strokeLinejoin="round" />
              <polygon points="18,8 40,10 30,26 8,26" fill="#6a2a1c" />
              <path d="M12 30L24 40M36 20L46 32" stroke="#ff9a2e" strokeWidth="3" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      ))}

      {/* Núcleo da Terra, em corte */}
      <svg viewBox="0 0 900 480" className="absolute bottom-0 left-1/2 w-[min(980px,135%)] -translate-x-1/2 overflow-visible">
        <defs>
          <radialGradient id="nucleo" cx="450" cy="480" r="440" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#fffbe0" />
            <stop offset=".1" stopColor="#fff0a0" />
            <stop offset=".22" stopColor="#ffd35a" />
            <stop offset=".36" stopColor="#ffa51f" />
            <stop offset=".52" stopColor="#ff7a14" />
            <stop offset=".68" stopColor="#e3500c" />
            <stop offset=".84" stopColor="#b53208" />
            <stop offset=".94" stopColor="#84200a" />
            <stop offset="1" stopColor="#5e1608" />
          </radialGradient>
          <radialGradient id="halo" cx="450" cy="480" r="540" gradientUnits="userSpaceOnUse">
            <stop offset=".8" stopColor="#ff8a2a" stopOpacity=".6" />
            <stop offset="1" stopColor="#ff8a2a" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="pulso">
            <stop offset="0" stopColor="#fffbe0" stopOpacity=".9" />
            <stop offset="1" stopColor="#fffbe0" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="450" cy="480" r="540" fill="url(#halo)">
          <animate attributeName="opacity" values=".7;1;.7" dur="4s" repeatCount="indefinite" />
        </circle>
        <circle cx="450" cy="480" r="440" fill="url(#nucleo)" stroke="#3a0a05" strokeWidth="8" />
        <path d="M120 320A380 380 0 0 1 330 130" stroke="#fff" strokeOpacity=".35" strokeWidth="10" strokeLinecap="round" fill="none" />
        <g fill="none" stroke="#ffe9a8" strokeOpacity=".22" strokeWidth="2">
          <circle cx="450" cy="480" r="330" />
          <circle cx="450" cy="480" r="190" />
        </g>
        <circle cx="450" cy="480" r="385" fill="none" stroke="#ffd27a" strokeOpacity=".35" strokeWidth="2" strokeDasharray="4 18">
          <animateTransform attributeName="transform" type="rotate" values="0 450 480;360 450 480" dur="80s" repeatCount="indefinite" />
        </circle>
        <circle cx="450" cy="480" r="150" fill="url(#pulso)">
          <animate attributeName="r" values="120;190;120" dur="3.5s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  )
}
