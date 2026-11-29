export default function PiePagina() {
  return (
    <footer className="grid gap-4 border-t border-tierra dark:border-ceniza px-6 py-8 md:flex md:items-center md:justify-between lg:px-12 dark:border-ceniza">
      <span className="font-display text-xl font-bold">Bucle</span>

      <ul className="flex gap-6">
        <li><a href="#como-funciona" className="hover:text-brasa-oscuro dark:hover:text-brasa">Cómo funciona</a></li>
        <li><a href="#planetas" className="hover:text-brasa-oscuro dark:hover:text-brasa">Planetas</a></li>
        <li><a href="#precios" className="hover:text-brasa-oscuro dark:hover:text-brasa">Precios</a></li>
      </ul>

      <p className="text-sm">© 2026 Bucle. Proyecto de clase.</p>
    </footer>
  )
}