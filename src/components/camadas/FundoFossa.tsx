import { Chamine, OlhosMonstro, OlhosNoEscuro } from './Animais'

/** Fundo da fossa oceânica: piso rochoso com chaminés, olhos à espreita e um monstro enorme na escuridão. */
export default function FundoFossa() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute right-[6%] top-[46%]">
        <OlhosMonstro />
      </div>
      <OlhosNoEscuro
        pares={[
          { x: '1%', y: '12%', e: 0.9, cor: '#ffd23f', dur: 15, ini: 1, fenda: true },
          { x: '0%', y: '78%', e: 1.1, cor: '#6af2c4', dur: 20, ini: 4, fenda: true },
          { x: '1%', y: '22%', e: 0.8, cor: '#b48bff', dur: 17, ini: 6, lado: 'dir', fenda: true },
          { x: '0%', y: '70%', e: 1, cor: '#ffd23f', dur: 22, ini: 10, lado: 'dir', fenda: true },
        ]}
      />
      <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[150px] w-full">
        <path d="M0 70Q150 30 300 58T600 44T900 62T1200 40V120H0Z" fill="#05030b" />
        <path d="M0 70Q150 30 300 58T600 44T900 62T1200 40" fill="none" stroke="#3a2a5a" strokeOpacity=".7" strokeWidth="3" />
      </svg>
      <div className="absolute bottom-[70px] left-[46%]">
        <Chamine e={1.1} />
      </div>
      <div className="absolute bottom-[60px] left-[68%]">
        <Chamine e={0.8} />
      </div>
      <div className="absolute bottom-[66px] left-[88%]">
        <Chamine e={0.9} />
      </div>
    </div>
  )
}
