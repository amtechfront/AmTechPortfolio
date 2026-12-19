import Cometas from './components/Cometas'
import Contato from './components/Contato'
import Crepusculo from './components/Crepusculo'
import Espaco from './components/Espaco'
import Faixa from './components/Faixa'
import Abissal from './components/Abissal'
import Header from './components/Header'
import Hero from './components/Hero'
import Luz from './components/Luz'
import Manto from './components/Manto'
import Profundidade from './components/Profundidade'
import Projeto from './components/Projeto'
import Servicos from './components/Servicos'

export default function App() {
  return (
    <div className="relative overflow-hidden bg-noite">
      <Espaco />
      <Cometas />

      {/* 1 — Espaço sideral (mantido) */}
      <div data-camada="espaco" className="relative">
        <Header />
        <Hero />
      </div>

      {/* 2 — Zona da Luz (superfície do oceano, 0m a -200m) */}
      <div data-camada="superficie" className="relative">
        <Luz />
        <Faixa />
      </div>

      {/* 3 — Zona do Crepúsculo (-200m a -1.000m) */}
      <div data-camada="crepusculo" className="relative">
        <Crepusculo />
      </div>

      {/* 4 — Zona Abissal e Fossas (-1.000m a -11.000m) */}
      <div data-camada="abissal" className="relative">
        <Abissal />
        <Servicos />
      </div>

      {/* 5 — Crosta e Manto (-11 km a -2.900 km) */}
      <div data-camada="manto" className="relative">
        <Manto />
        <Projeto />
      </div>

      {/* 6 — Núcleo da Terra (-5.100 km a -6.371 km) */}
      <div data-camada="nucleo" className="relative">
        <Contato />
      </div>

      <Profundidade />
    </div>
  )
}
