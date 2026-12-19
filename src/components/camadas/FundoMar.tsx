import { rnd } from '../../lib/aleatorio'
import { AguaViva, Nadador, Parado, Peixe, PeixePalhaco, Submarino, Tartaruga, Tubarao } from './Animais'

const PERIODO = 240
const onda = (base: number, amp: number) =>
  `M0 0V${base}` + `q${PERIODO / 4} -${amp} ${PERIODO / 2} 0` + ` t${PERIODO / 2} 0`.repeat(11) + 'V0Z'

const CARDUME = [
  { y: '6%', dur: 70, atraso: 0, cor: '#ffd23f', cor2: '#ff8a4c', e: 0.5, x: '14vw' },
  { y: '10%', dur: 76, atraso: 3, cor: '#ffd23f', cor2: '#ff8a4c', e: 0.42, x: '34vw' },
  { y: '4%', dur: 84, atraso: 9, cor: '#2de2e6', cor2: '#2a72d8', e: 0.46, x: '84vw' },
]

const BOLHAS = Array.from({ length: 10 }, (_, i) => ({
  x: 2 + rnd(i + 10) * 96,
  t: 6 + rnd(i + 30) * 12,
  dur: 8 + rnd(i + 50) * 8,
  alt: 380 + rnd(i + 70) * 360,
}))

const NEVE = Array.from({ length: 22 }, (_, i) => ({
  x: rnd(i + 500) * 100,
  r: 1 + rnd(i + 520) * 1.6,
  dur: 14 + rnd(i + 540) * 14,
  ini: rnd(i + 560) * 20,
}))

const RAIOS = [
  { x: 6, w: 150, o: 0.1, dur: 9 },
  { x: 28, w: 110, o: 0.08, dur: 12 },
  { x: 52, w: 170, o: 0.1, dur: 10 },
  { x: 76, w: 120, o: 0.08, dur: 13 },
]

/** Água clara da zona da luz e do crepúsculo: raios de sol, cardume, tartaruga, submarino e águas-vivas. */
export default function FundoMar() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ WebkitMaskImage: 'linear-gradient(#000 calc(100% - 220px), transparent 100%)', maskImage: 'linear-gradient(#000 calc(100% - 220px), transparent 100%)' }}
    >
      {/* Brilho do sol entrando na água */}
      <div className="absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_70%_100%_at_50%_0%,rgba(255,255,255,.45),rgba(160,240,255,.18)_45%,transparent_75%)]" />

      {/* Superfície vista de baixo */}
      <svg viewBox="0 0 1200 70" preserveAspectRatio="none" className="absolute left-0 top-0 h-14 w-full">
        <path d={onda(38, 26)} fill="#d8f4ff" opacity=".55">
          <animateTransform attributeName="transform" type="translate" from="0 0" to={`-${PERIODO} 0`} dur="9s" repeatCount="indefinite" />
        </path>
        <path d={onda(24, 18)} fill="#ffffff" opacity=".5">
          <animateTransform attributeName="transform" type="translate" from={`-${PERIODO} 0`} to="0 0" dur="7s" repeatCount="indefinite" />
        </path>
      </svg>

      {/* Raios de sol */}
      {RAIOS.map((r) => (
        <svg key={r.x} viewBox="0 0 100 400" preserveAspectRatio="none" className="absolute top-0 h-[460px]" style={{ left: `${r.x}%`, width: r.w }}>
          <polygon points="30,0 70,0 100,400 0,400" fill="#fff" opacity={r.o}>
            <animate attributeName="opacity" values={`${r.o};${r.o * 2};${r.o}`} dur={`${r.dur}s`} repeatCount="indefinite" />
          </polygon>
        </svg>
      ))}

      {/* Neve marinha e bolhas */}
      {NEVE.map((n, i) => (
        <svg key={i} viewBox="0 0 10 10" className="absolute top-0" style={{ left: `${n.x}%`, width: n.r * 2, height: n.r * 2 }}>
          <circle cx="5" cy="5" r="4" fill="#fff" opacity="0">
            <animateTransform attributeName="transform" type="translate" values="0 0;0 800" dur={`${n.dur}s`} begin={`-${n.ini}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;.6;.6;0" dur={`${n.dur}s`} begin={`-${n.ini}s`} repeatCount="indefinite" />
          </circle>
        </svg>
      ))}
      {BOLHAS.map((b, i) => (
        <svg key={i} viewBox="0 0 20 20" className="absolute bottom-0" style={{ left: `${b.x}%`, width: b.t, height: b.t }}>
          <circle cx="10" cy="10" r="8.5" fill="#cfefff" fillOpacity=".25" stroke="#fff" strokeOpacity=".8" strokeWidth="1.6" opacity="0">
            <animateTransform attributeName="transform" type="translate" values={`0 0;6 -${b.alt / 2};-6 -${b.alt}`} dur={`${b.dur}s`} begin={`-${i * 1.4}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;1;1;0" dur={`${b.dur}s`} begin={`-${i * 1.4}s`} repeatCount="indefinite" />
          </circle>
        </svg>
      ))}

      {/* Zona da luz: faixa de cima */}
      {CARDUME.map((c, i) => (
        <Nadador key={i} y={c.y} dur={c.dur} atraso={c.atraso} x={c.x} e={c.e}>
          <Peixe cor={c.cor} cor2={c.cor2} e={1} />
        </Nadador>
      ))}
      <Nadador y="13%" dur={74} atraso={30} volta x="72vw" e={0.55}>
        <PeixePalhaco />
      </Nadador>
      <Nadador y="5%" dur={130} atraso={40} x="56vw" e={0.6}>
        <Tartaruga />
      </Nadador>

      {/* Zona do crepúsculo: faixa de baixo */}
      <Nadador y="70%" dur={150} atraso={60} x="20vw" e={0.55}>
        <Submarino />
      </Nadador>
      <div className="absolute inset-x-0 opacity-70" style={{ top: '86%' }}>
        <Nadador y="0" dur={100} atraso={30} volta x="66vw" e={0.55}>
          <Tubarao />
        </Nadador>
      </div>
      <Parado x="88%" y="66%" e={0.7}>
        <AguaViva cor="#ff8fc0" />
      </Parado>
    </div>
  )
}
