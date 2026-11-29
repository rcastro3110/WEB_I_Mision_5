# Bucle

Landing page de un juego, **Bucle**: una juego para explorar un sistema solar en miniatura. Tienes 22 minutos por vuelta para descubrir pistas, y al acabar el tiempo todo se reinicia pero tu mapa se conserva. Es un producto ficticio; la página solo lo presenta. Inspirado en el video juego **Outer Wilds**

Trabajo de la misión M5 «Pixel Perfect» (Desarrollo Web I, U-tad). Inspirada en un juego de exploración espacial.

## Tecnologías

- React + Vite
- Tailwind CSS v4 (configuración CSS-first: `@import "tailwindcss"` y `@theme`, sin `tailwind.config.js`)


## Qué tiene la página

Barra de navegación con botón de modo claro/oscuro, portada, «Cómo funciona», «Planetas», precios, llamada final y pie de página.

## Estructura

- `src/index.css`: Tailwind, variante `dark` por clase y tokens de diseño en `@theme`.
- `src/App.jsx`: monta las secciones.
- `src/components/`: `Navbar`, `Portada`, `ComoFunciona`, `Planetas`, `Precios`, `LlamadaFinal` y `PiePagina`.

## Decisiones de diseño

- **Tokens en `@theme`:** colores propios con nombre (`noche`, `noche-claro`, `brasa`, `brasa-oscuro`, `crema`, `tierra`, `verde`, `agua`, `ceniza`) y la fuente `font-display`. Todos los colores de la página salen de ahí.
- **Mobile-first:** las clases sin prefijo son para móvil y se añaden `sm:`, `md:` y `lg:` para pantallas mayores.
- **Grid y flex:** grid para las rejillas de tarjetas y la portada en dos columnas, flex para la barra, el pie y el centrado de elementos.
- **Modo oscuro:** variante `dark:` activada con una clase en `<html>` (`@custom-variant`), con un botón que la alterna. Cada color de fondo y de texto tiene su par `dark:`.
- **Accesibilidad:** contraste revisado con la fórmula WCAG en los dos temas, bordes más claros en oscuro, anillo de foco visible con `focus-visible`, `aria-label` en el botón de tema y `lang="es"`.
- **Los datos de las listas** (pasos, planetas y planes) están en arrays y se pintan con `.map()`.
- **Animaciones (bonus):** `--animate-aparecer` y `--animate-orbita*` con sus `@keyframes`, registrados en `@theme`. Los planetas de la portada orbitan alrededor del sol (dos de ellos entre sí) y todo se aplica con `motion-safe:` para respetar la preferencia de reducir movimiento.


## Uso de IA

**Herramienta:** Claude (chat de claude.ai), usado paso a paso durante toda la misión.

**Qué le delegué:**
- Proponerme ideas de producto para la landing y la estructura de secciones.
- Escribir el código de cada componente y de los tokens de `@theme`, uno a uno.
- Calcular los ratios de contraste de la paleta y proponer los cambios de accesibilidad.

**Prompts clave:**
1. «¿Por qué se hace un map?», para entender por qué usaba `.map()` y no tarjetas repetidas.
2. «¿Y cómo sé cuándo va a cambiar si es 1280, 768 o 360?», para entender los breakpoints.

**Qué hice yo:**
- Elegí la idea del producto y la dirección visual.
- Decidí los nombres de los planetas y la estructura de precios (producto, expansión y pack), y quité el borde destacado de las tarjetas.
- Ajusté los tamaños y márgenes de los planetas de la portada.

**Cómo lo verifiqué:**
- Ejecuté la página con `npm run dev` después de cada paso y comprobé el resultado en el navegador.
- Probé el cambio entre modo claro y oscuro y recorrí la página con Tab.
- Cuando algo falló, leí el error de la terminal y lo arreglé.

