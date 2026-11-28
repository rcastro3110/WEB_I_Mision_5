export default function Portada() {
  return (
    <section className="grid items-center gap-10 px-6 py-12 lg:grid-cols-2 lg:px-12 lg:py-24">
      <div>
        <h1 className="font-display text-4xl font-bold md:text-5xl lg:text-6xl">
          Tienes 22 minutos
        </h1>
        <p className="mt-4 max-w-md text-lg">
          Explora un sistema solar en miniatura, descubre sus secretos y vuelve
          a empezar cuando se acabe el tiempo.
        </p>
        <a
          href="#como-funciona"
          className="mt-8 inline-block rounded-lg bg-brasa-oscuro px-6 py-3 font-semibold text-crema hover:bg-tierra focus-visible:ring-2 focus-visible:ring-noche dark:focus-visible:ring-crema"
        >
          Empezar a explorar
        </a>
      </div>

      <div className="flex items-center justify-center gap-6">
        <div className="size-16 rounded-full border border-tierra dark:border-ceniza bg-verde"></div>
        <div className="size-28 rounded-full border border-tierra dark:border-ceniza bg-agua"></div>
        <div className="size-20 rounded-full border-4 border-brasa"></div>
      </div>
    </section>
  )
}