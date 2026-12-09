/**
 * Painel lateral de imagem para páginas de autenticação (reutilizável entre login e cadastro).
 */
export function AuthBanner({ src, alt, className = '' }) {
  return (
    <div
      className={`overflow-hidden rounded-xl bg-cc-bg ${className}`.trim()}
    >
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover object-center"
      />
    </div>
  )
}
