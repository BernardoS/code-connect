import { useState } from 'react'
import { Button } from '../atoms/Button'
import { Checkbox } from '../atoms/Checkbox'
import { TextLink } from '../atoms/TextLink'
import { FormField } from '../molecules/FormField'

/**
 * Formulário de login com validação local, opção de lembrar sessão e recuperação de senha.
 */
export function LoginForm({
  onSubmit,
  onForgotPassword,
  isSubmitting = false,
  errorMessage = '',
  statusMessage = '',
}) {
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(true)
  const [fieldErrors, setFieldErrors] = useState({ identifier: '', password: '' })

  function handleIdentifierChange(event) {
    setIdentifier(event.target.value)
    if (fieldErrors.identifier) {
      setFieldErrors((prev) => ({ ...prev, identifier: '' }))
    }
  }

  function handlePasswordChange(event) {
    setPassword(event.target.value)
    if (fieldErrors.password) {
      setFieldErrors((prev) => ({ ...prev, password: '' }))
    }
  }

  function handleForgotPasswordClick(event) {
    if (onForgotPassword) {
      event.preventDefault()
      onForgotPassword()
    }
  }

  function handleFormSubmit(event) {
    event.preventDefault()

    const trimmedIdentifier = identifier.trim()
    const nextErrors = {
      identifier: trimmedIdentifier ? '' : 'Informe seu e-mail ou usuário.',
      password: password ? '' : 'Informe sua senha.',
    }

    if (nextErrors.identifier || nextErrors.password) {
      setFieldErrors(nextErrors)
      return
    }

    setFieldErrors({ identifier: '', password: '' })
    onSubmit?.({
      identifier: trimmedIdentifier,
      password,
      rememberMe,
    })
  }

  return (
    <form className="flex flex-col gap-5" onSubmit={handleFormSubmit} noValidate>
      <FormField
        id="login-identifier"
        label="Email ou usuário"
        type="text"
        value={identifier}
        onChange={handleIdentifierChange}
        placeholder="usuario123"
        autoComplete="username"
        error={fieldErrors.identifier}
        disabled={isSubmitting}
        required
      />

      <FormField
        id="login-password"
        label="Senha"
        type="password"
        value={password}
        onChange={handlePasswordChange}
        placeholder="******"
        autoComplete="current-password"
        error={fieldErrors.password}
        disabled={isSubmitting}
        required
      />

      <div className="flex items-center justify-between gap-4">
        <Checkbox
          id="remember-me"
          label="Lembrar-me"
          checked={rememberMe}
          onChange={(event) => setRememberMe(event.target.checked)}
          disabled={isSubmitting}
        />
        <TextLink href="#esqueci-a-senha" onClick={handleForgotPasswordClick}>
          Esqueci a senha
        </TextLink>
      </div>

      {errorMessage ? (
        <p
          role="alert"
          className="m-0 rounded-md border border-cc-danger/60 bg-cc-danger/10 px-3 py-2 text-xs text-cc-danger"
        >
          {errorMessage}
        </p>
      ) : null}

      {statusMessage ? (
        <p
          role="status"
          className="m-0 rounded-md border border-cc-accent/50 bg-cc-accent/10 px-3 py-2 text-xs text-cc-accent"
        >
          {statusMessage}
        </p>
      ) : null}

      <Button type="submit" loading={isSubmitting} icon="→" className="mt-1">
        {isSubmitting ? 'Entrando...' : 'Login'}
      </Button>
    </form>
  )
}
