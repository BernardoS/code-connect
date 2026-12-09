/**
 * Rótulo tipográfico associado a um campo de formulário.
 */
export function Label({ htmlFor, children, className = '' }) {
  return (
    <label
      htmlFor={htmlFor}
      className={`block text-base font-normal text-cc-text ${className}`.trim()}
    >
      {children}
    </label>
  )
}
