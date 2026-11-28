const PLANES = [
  {
    nombre: 'Outer Wilds',
    precio: '25 €',
    destacado: false,
    incluye: ['La app completa', 'Todos los planetas', 'Tu mapa guardado'],
  },
  {
    nombre: 'DLC: Echoes of the Wild',
    precio: '15 €',
    destacado: false,
    incluye: ['Nuevos planetas', 'Pistas nuevas', 'Requiere Bucle'],
  },
  {
    nombre: 'Outer Wilds + DLC: Echoes of the Wild',
    precio: '35 €',
    destacado: true,
    incluye: ['La app completa', 'Todas las expansiones', 'Ahorras 5 €'],
  },
]

export default function Precios() {
  return (
    <section id="precios" className="px-6 py-12 lg:px-12">
      <h2 className="font-display text-3xl font-bold">Precios</h2>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {PLANES.map((plan) => (
          <article
            key={plan.nombre}
            className={`rounded-xl p-6 dark:bg-noche-claro ${
              plan.destacado
                ? 'border-2 border-brasa-oscuro dark:border-brasa'
                : 'border border-tierra dark:border-ceniza'
            }`}
          >
            <h3 className="font-display text-xl font-bold">{plan.nombre}</h3>
            <p className="mt-2 text-3xl font-bold">{plan.precio}</p>

            <ul className="mt-4 grid gap-2">
              {plan.incluye.map((linea) => (
                <li key={linea}>{linea}</li>
              ))}
            </ul>

            <button className="mt-6 cursor-pointer rounded-lg bg-brasa-oscuro px-6 py-3 font-semibold text-crema hover:bg-tierra focus-visible:ring-2 focus-visible:ring-brasa">
              Elegir {plan.nombre}
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}