import { rnd } from '../../lib/aleatorio'
import { AguaViva, Lanterna, LulaGigante, Nadador, OlhosNoEscuro, Parado, Tamboril, Viperfish } from './Animais'

const NEVE = Array.from({ length: 28 }, (_, i) => ({
  x: rnd(i + 900) * 100,
  r: 1 + rnd(i + 920) * 1.6,
  dur: 16 + rnd(i + 940) * 16,
  ini: rnd(i + 960) * 24,
}))

const LUZES = Array.from({ length: 8 }, (_, i) => ({
  x: rnd(i + 1000) * 100,
  y: rnd(i + 1020) * 100,
  r: 3 + rnd(i + 1040) * 4,
  cor: ['#7fe6ff', '#9b87ff', '#6af2c4'][i % 3],
  dur: 3 + rnd(i + 1060) * 4,
}))

/** Zonas da meia-noite e abissal: bichos luminosos, neve marinha e a lula gigante. */
export default function FundoAbismo() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ WebkitMaskImage: 'linear-gradient(transparent 0, #000 200px, #000 calc(100% - 220px), transparent 100%)', maskImage: 'linear-gradient(transparent 0, #000 200px, #000 calc(100% - 220px), transparent 100%)' }}
    >
      {NEVE.map((n, i) => (
        <svg key={i} viewBox="0 0 10 10" className="absolute top-0" style={{ left: `${n.x}%`, width: n.r * 2, height: n.r * 2 }}>
          <circle cx="5" cy="5" r="4" fill="#cfe6ff" opacity="0">
            <animateTransform attributeName="transform" type="translate" values="0 0;0 1100" dur={`${n.dur}s`} begin={`-${n.ini}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;.55;.55;0" dur={`${n.dur}s`} begin={`-${n.ini}s`} repeatCount="indefinite" />
          </circle>
        </svg>
      ))}
      {LUZES.map((l, i) => (
        <svg key={i} viewBox="0 0 20 20" className="absolute" style={{ left: `${l.x}%`, top: `${l.y}%`, width: l.r * 5, height: l.r * 5 }}>
          <circle cx="10" cy="10" r={l.r} fill={l.cor} opacity=".6">
            <animate attributeName="opacity" values=".15;.8;.15" dur={`${l.dur}s`} begin={`-${i}s`} repeatCount="indefinite" />
          </circle>
        </svg>
      ))}

      {/* Meia-noite: faixa de cima */}
      <Nadador y="4%" dur={80} atraso={5} x="24vw" e={0.6}>
        <Lanterna />
      </Nadador>
      <Nadador y="8%" dur={76} atraso={20} volta x="62vw" e={0.5}>
        <Lanterna />
      </Nadador>
      <Parado x="5%" y="6%" e={0.6}>
        <AguaViva cor="#7fe6ff" />
      </Parado>

      {/* Fundo: faixa de baixo */}
      <Nadador y="56%" dur={140} atraso={30} x="18vw" e={0.7}>
        <Tamboril />
      </Nadador>
      <Nadador y="80%" dur={110} atraso={70} volta x="64vw" e={0.6}>
        <Viperfish />
      </Nadador>
      <Parado x="74%" y="52%" e={0.75}>
        <LulaGigante />
      </Parado>
      <OlhosNoEscuro
        pares={[
          { x: '1%', y: '40%', e: 0.7, cor: '#ffd23f', dur: 14, ini: 2, fenda: true },
          { x: '1%', y: '72%', e: 0.8, cor: '#6af2c4', dur: 19, ini: 5, fenda: true },
          { x: '0%', y: '58%', e: 0.75, cor: '#b48bff', dur: 21, ini: 15, lado: 'dir', fenda: true },
          { x: '3%', y: '86%', e: 0.6, cor: '#ff5a3a', dur: 16, ini: 7, lado: 'dir' },
        ]}
      />
    </div>
  )
}
