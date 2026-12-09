/**
 * Divisor horizontal com legenda central para separar seções do formulário.
 */
export function Divider({ text, className = '' }) {
  return (
    <div
      className={`flex items-center gap-3 text-xs text-cc-muted ${className}`.trim()}
      role="separator"
    >
      <span className="h-px flex-1 bg-cc-muted/40" aria-hidden="true" />
      {text ? <span className="shrink-0">{text}</span> : null}
      <span className="h-px flex-1 bg-cc-muted/40" aria-hidden="true" />
    </div>
  )
}
