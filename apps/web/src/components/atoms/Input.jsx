/**
 * Campo de entrada base estilizado para formulários da aplicação.
 */
export function Input({
  id,
  type = 'text',
  hasError = false,
  className = '',
  ...props
}) {
  const errorClasses = hasError
    ? 'ring-2 ring-cc-danger'
    : 'focus:ring-2 focus:ring-cc-accent'

  return (
    <input
      id={id}
      type={type}
      aria-invalid={hasError || undefined}
      className={`w-full rounded-md bg-cc-input px-4 py-2.5 text-sm text-[#171d1f] placeholder:text-[#3e4648] focus:outline-none ${errorClasses} ${className}`.trim()}
      {...props}
    />
  )
}
