import { Input } from '../atoms/Input'
import { Label } from '../atoms/Label'

/**
 * Campo de formulário completo (rótulo, input e mensagem de erro) reutilizável em fluxos de autenticação.
 */
export function FormField({
  id,
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  error = '',
  autoComplete,
  required = false,
  disabled = false,
  className = '',
}) {
  const errorId = error ? `${id}-error` : undefined

  return (
    <div className={`flex flex-col gap-2 ${className}`.trim()}>
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required={required}
        disabled={disabled}
        hasError={Boolean(error)}
        aria-describedby={errorId}
      />
      {error ? (
        <p id={errorId} role="alert" className="text-xs text-cc-danger">
          {error}
        </p>
      ) : null}
    </div>
  )
}
