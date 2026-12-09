/**
 * Link textual reutilizável com variantes visualmente discretas ou em destaque.
 */
export function TextLink({
  href = '#',
  variant = 'muted',
  icon = null,
  children,
  className = '',
  ...props
}) {
  const variantClasses =
    variant === 'accent'
      ? 'text-sm font-medium text-cc-accent hover:underline underline-offset-4'
      : 'text-xs text-cc-muted underline underline-offset-2 hover:text-cc-text'

  return (
    <a
      href={href}
      className={`inline-flex items-center gap-1.5 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cc-accent ${variantClasses} ${className}`.trim()}
      {...props}
    >
      <span>{children}</span>
      {icon ? <span aria-hidden="true">{icon}</span> : null}
    </a>
  )
}
