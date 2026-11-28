import Navbar from './components/Navbar.jsx'
import Portada from './components/Portada.jsx'
import ComoFunciona from './components/ComoFunciona.jsx'
import Planetas from './components/Planetas.jsx'
import Precios from './components/Precios.jsx'
import LlamadaFinal from './components/LlamadaFinal.jsx'
import PiePagina from './components/PiePagina.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-crema text-noche dark:bg-noche dark:text-crema">
      <Navbar />
      <main>
        <Portada />
        <ComoFunciona />
        <Planetas />
        <Precios />
        <LlamadaFinal />
      </main>
      <PiePagina />
    </div>
  )
}