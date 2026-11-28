const ORBITAS = [
  { aro: 'size-38 motion-safe:animate-orbita-lenta', planeta: '-mt-3 size-6 bg-verde' },
  {
    aro: 'size-51 motion-safe:animate-orbita',
    planeta: '-mt-3 flex size-6 items-center justify-center border-4 border-brasa',
    punto: true,
  },
  { aro: 'size-67 motion-safe:animate-orbita-media', planeta: '-mt-4.5 size-9 bg-agua' },
  {
    aro: 'size-85 motion-safe:animate-orbita-lenta',
    planeta: '-mt-4 size-8 border-2 border-tierra bg-noche dark:border-ceniza',
  },
]

export default function Portada() {
  return (
    <section className="grid items-center gap-10 overflow-hidden px-6 py-12 lg:grid-cols-2 lg:px-12 lg:py-24">
      <div className="motion-safe:animate-aparecer">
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

      <div className="relative mx-auto mt-8 flex size-72 items-center justify-center motion-safe:animate-aparecer">
        <div className="size-10 rounded-full bg-brasa-oscuro"></div>

        <div className="absolute flex size-22 items-start justify-center rounded-full border border-tierra motion-safe:animate-orbita-media dark:border-ceniza">
          <div className="-mt-4.5 flex size-9 items-center justify-between motion-safe:animate-orbita">
            <div className="size-4 rounded-full bg-ceniza"></div>
            <div className="size-4 rounded-full bg-brasa"></div>
          </div>
        </div>

        {ORBITAS.map((orbita) => (
          <div
            key={orbita.aro}
            className={`absolute flex items-start justify-center rounded-full border border-tierra dark:border-ceniza ${orbita.aro}`}
          >
            <div className={`rounded-full ${orbita.planeta}`}>
              {orbita.punto && (
                <div className="size-2 rounded-full bg-noche dark:bg-crema"></div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}