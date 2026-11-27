import Navbar from './components/Navbar.jsx'
import Portada from './components/Portada.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-crema text-noche dark:bg-noche dark:text-crema">
      <Navbar />
      <main className="p-6">
        <Portada />
      </main>
    </div>
  )
}