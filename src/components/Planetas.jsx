const PLANETAS = [
  {
    nombre: 'Timber Hearth',
    circulo: 'bg-verde',
    texto: 'Un planeta tan normal que sospechas de él.',
  },
  {
    nombre: 'Ash Twin',
    circulo: 'bg-brasa',
    texto: 'Calienta de día y arde de noche. Tiene un hermano.',
  },
  {
    nombre: 'Ember Twin',
    circulo: 'bg-ceniza',
    texto: 'Silencioso y frío. Su hermano naranja nunca está lejos.',
  },
  {
    nombre: 'Brittle Hollow',
    circulo: 'flex items-center justify-center border-4 border-brasa',
    punto: true,
    texto: 'Un anillo sin nada dentro. Nadie sabe qué falta.',
  },
  {
    nombre: 'Giant´s Deep',
    circulo: 'bg-agua',
    texto: 'Un mar entero que vigila su propia órbita.',
  },
  {
    nombre: 'Dark Bramble',
    circulo: 'border-2 border-tierra dark:border-ceniza bg-noche',
    texto: 'Aquí no llega la luz. Lleva linterna.',
  },
]

export default function Planetas() {
  return (
    <section id="planetas" className="px-6 py-12 lg:px-12">
      <h2 className="font-display text-3xl font-bold">Planetas</h2>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PLANETAS.map((planeta) => (
          <article
            key={planeta.nombre}
            className="rounded-xl border border-tierra dark:border-ceniza p-6 dark:bg-noche-claro"
          >
            <div className={`size-20 rounded-full ${planeta.circulo}`}>
              {planeta.punto && <div className="size-4 rounded-full bg-noche dark:bg-crema"></div>}
            </div>
            <h3 className="mt-4 font-display text-xl font-bold">{planeta.nombre}</h3>
            <p className="mt-2">{planeta.texto}</p>
          </article>
        ))}
      </div>
    </section>
  )
}