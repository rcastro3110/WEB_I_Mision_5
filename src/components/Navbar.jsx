export default function Navbar() {
  function cambiarTema() {
    document.documentElement.classList.toggle('dark')
  }

  return (
    <header>
      <nav className="flex items-center justify-between px-6 py-4">
        <span className="font-display text-2xl font-bold">Outer Wilds</span>

        <div className="flex items-center gap-6">
          <ul className="hidden gap-6 md:flex">
            <li><a href="#como-funciona" className="hover:text-brasa-oscuro dark:hover:text-brasa">Cómo funciona</a></li>
            <li><a href="#planetas" className="hover:text-brasa-oscuro dark:hover:text-brasa">Planetas</a></li>
            <li><a href="#precios" className="hover:text-brasa-oscuro dark:hover:text-brasa">Precios</a></li>
          </ul>

          <button
            onClick={cambiarTema}
            aria-label="Cambiar entre modo claro y oscuro"
            className="size-11 cursor-pointer rounded-full border border-tierra dark:border-ceniza text-xl focus-visible:ring-2 focus-visible:ring-noche dark:focus-visible:ring-crema"
          >
            ◐
          </button>
        </div>
      </nav>

      <details className="px-6 pb-4 md:hidden">
        <summary className="cursor-pointer font-semibold focus-visible:ring-2 focus-visible:ring-noche dark:focus-visible:ring-crema">
          Menú
        </summary>
        <ul className="mt-2">
          <li><a href="#como-funciona" className="block py-2 hover:text-brasa-oscuro dark:hover:text-brasa">Cómo funciona</a></li>
          <li><a href="#planetas" className="block py-2 hover:text-brasa-oscuro dark:hover:text-brasa">Planetas</a></li>
          <li><a href="#precios" className="block py-2 hover:text-brasa-oscuro dark:hover:text-brasa">Precios</a></li>
        </ul>
      </details>

    </header>
  )
}