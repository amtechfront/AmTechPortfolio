import Cometas from './components/Cometas'
import Contato from './components/Contato'
import Espaco from './components/Espaco'
import Faixa from './components/Faixa'
import Header from './components/Header'
import Hero from './components/Hero'
import Paisagem from './components/Paisagem'
import Profundidade from './components/Profundidade'
import Projeto from './components/Projeto'
import Servicos from './components/Servicos'
import Templates from './components/Templates'

export default function App() {
  return (
    <div className="relative overflow-hidden bg-[linear-gradient(180deg,#05020f_0,#140a2c_650px,#160b2e_900px)]">
      <Espaco />
      <Cometas />
      <div data-camada="espaco">
        <Header />
        <Hero />
      </div>
      <div data-camada="superficie">
        <Paisagem />
        <Faixa />
      </div>
      <Servicos />
      <Templates />
      <Projeto />
      <Contato />
      <Profundidade />
    </div>
  )
}
