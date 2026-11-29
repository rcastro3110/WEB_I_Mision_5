import Boton from './Boton.jsx'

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
      <Boton href="#precios" className="mt-8">
        Empezar a explorar
      </Boton>
    </section>
  )
}