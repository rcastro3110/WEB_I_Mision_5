const PASOS = [
  { titulo: 'Explora', texto: 'Elige un planeta y tienes 22 minutos para recorrerlo.' },
  { titulo: 'Descubre', texto: 'Cada pista que encuentras se guarda en tu mapa.' },
  { titulo: 'Repite', texto: 'El tiempo se reinicia, tu mapa no. Cada vuelta llegas más lejos.' },
]

export default function ComoFunciona() {
  return (
    <section id="como-funciona" className="px-6 py-12 lg:px-12">
      <h2 className="font-display text-3xl font-bold">Cómo funciona</h2>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {PASOS.map((paso, i) => (
          <article
            key={paso.titulo}
            className="rounded-xl border border-tierra dark:border-ceniza p-6 dark:bg-noche-claro"
          >
            <div className="flex size-10 items-center justify-center rounded-full bg-brasa-oscuro font-bold text-crema">
              {i + 1}
            </div>
            <h3 className="mt-4 font-display text-xl font-bold">{paso.titulo}</h3>
            <p className="mt-2">{paso.texto}</p>
          </article>
        ))}
      </div>
    </section>
  )
}