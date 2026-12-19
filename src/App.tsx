import Brilho from './components/Brilho'
import Cometas from './components/Cometas'
import Contato from './components/Contato'
import DepthIndicator from './components/DepthIndicator'
import Fundo from './components/Fundo'
import Header from './components/Header'
import Hero from './components/Hero'
import Oceano from './components/Oceano'
import Projeto from './components/Projeto'
import Servicos from './components/Servicos'

export default function App() {
  return (
    <div className="relative isolate overflow-hidden bg-noite">
      <Fundo />
      <Brilho />
      <Cometas />
      <Header />
      <DepthIndicator />
      <Hero />
      <Oceano />
      <Servicos />
      <Projeto />
      <Contato />
    </div>
  )
}
