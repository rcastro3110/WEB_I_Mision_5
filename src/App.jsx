import Navbar from './components/Navbar.jsx'
import Portada from './components/Portada.jsx'
import ComoFunciona from './components/ComoFunciona.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-crema text-noche dark:bg-noche dark:text-crema">
      <Navbar />
      <main>
        <Portada />
        <ComoFunciona />
      </main>
    </div>
  )
}