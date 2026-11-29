import Boton from './Boton.jsx'

export default function LlamadaFinal() {
  return (
    <section className="px-6 py-12 text-center lg:px-12 lg:py-24">
              <img src="https://image.api.playstation.com/vulcan/ap/rnd/202208/1623/Zofebh60Ue7Zt5sC10UAtU3D.png" alt="" className="mx-auto mb-8 w-5/6 max-w-md rounded-xl" />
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