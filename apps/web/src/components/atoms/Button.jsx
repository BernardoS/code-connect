/**
 * Botão reutilizável com suporte a variantes visuais, ícone à direita e estado de carregamento.
 */
export function Button({
  children,
  type = 'button',
  variant = 'primary',
  icon = null,
  loading = false,
  disabled = false,
  className = '',
  ...props
}) {
  const variantClasses =
    variant === 'secondary'
      ? 'bg-cc-surface-alt text-cc-text border border-cc-border hover:border-cc-accent'
      : 'bg-cc-accent text-cc-accent-dark font-semibold hover:brightness-95 active:scale-[0.99]'

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-3 text-base transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cc-accent disabled:cursor-not-allowed disabled:opacity-60 ${variantClasses} ${className}`.trim()}
      {...props}
    >
      <span>{children}</span>
      {!loading && icon ? <span aria-hidden="true">{icon}</span> : null}
    </button>
  )
}
