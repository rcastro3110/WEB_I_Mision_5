export default function Boton({ href, className = '', children, ...props }) {
  const clases = `inline-block rounded-lg bg-brasa-oscuro px-6 py-3 font-semibold text-crema hover:bg-tierra focus-visible:ring-2 focus-visible:ring-noche dark:focus-visible:ring-crema ${className}`

  if (href) {
    return (
      <a href={href} className={clases} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button className={`cursor-pointer ${clases}`} {...props}>
      {children}
    </button>
  )
}