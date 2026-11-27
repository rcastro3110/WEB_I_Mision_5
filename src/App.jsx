import Navbar from './components/Navbar.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-crema text-noche dark:bg-noche dark:text-crema">
      <Navbar />
      <main className="p-6">
        <h1 className="font-display text-3xl font-bold">Tienes 22 minutos</h1>
      </main>
    </div>
  )
}