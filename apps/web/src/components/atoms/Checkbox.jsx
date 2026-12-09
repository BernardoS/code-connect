/**
 * Caixa de seleção acessível com rótulo inline.
 */
export function Checkbox({
  id,
  label,
  checked = false,
  onChange,
  className = '',
  ...props
}) {
  return (
    <label
      htmlFor={id}
      className={`inline-flex cursor-pointer items-center gap-2 text-xs text-cc-muted select-none hover:text-cc-text ${className}`.trim()}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 cursor-pointer rounded border border-cc-muted bg-transparent accent-cc-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cc-accent"
        {...props}
      />
      <span>{label}</span>
    </label>
  )
}
