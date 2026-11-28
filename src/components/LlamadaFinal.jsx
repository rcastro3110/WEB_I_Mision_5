export default function LlamadaFinal() {
  return (
    <section className="px-6 py-12 text-center lg:px-12 lg:py-24">
      <h2 className="font-display text-3xl font-bold md:text-5xl">
        Tu primera vuelta empieza ahora
      </h2>
      <p className="mx-auto mt-4 max-w-md text-lg">
        Elige un planeta, mira el reloj y vuelve cuando quieras. Tu mapa te
        espera.
      </p>
      <a
        href="#precios"
        className="mt-8 inline-block rounded-lg bg-brasa-oscuro px-6 py-3 font-semibold text-crema hover:bg-tierra focus-visible:ring-2 focus-visible:ring-noche dark:focus-visible:ring-crema"
      >
        Empezar a explorar
      </a>
    </section>
  )
}