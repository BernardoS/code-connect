import { useState } from 'react'
import { AuthFooterLink } from '../molecules/AuthFooterLink'
import { AuthCard } from '../organisms/AuthCard'
import { LoginForm } from '../organisms/LoginForm'
import { SocialAuthGroup } from '../organisms/SocialAuthGroup'
import { AuthTemplate } from '../templates/AuthTemplate'

function RegisterDocumentIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5 2.5H11C11.8284 2.5 12.5 3.17157 12.5 4V12.5C12.5 13.3284 11.8284 14 11 14H5C4.17157 14 3.5 13.3284 3.5 12.5V4C3.5 3.17157 4.17157 2.5 5 2.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M6 1.5H10V3H6V1.5Z"
        fill="currentColor"
      />
      <path
        d="M5.75 6.5H10.25M5.75 9H10.25M5.75 11.5H8.5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  )
}

/**
 * Página inicial de login do CodeConnect composta a partir dos blocos reutilizáveis de autenticação.
 */
export function LoginPage({
  onLogin,
  onSocialLogin,
  onForgotPassword,
  onNavigateToRegister,
}) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [statusMessage, setStatusMessage] = useState('')

  async function handleLoginSubmit(credentials) {
    setErrorMessage('')
    setStatusMessage('')

    if (!onLogin) {
      setStatusMessage(`Login validado para "${credentials.identifier}".`)
      return
    }

    setIsSubmitting(true)
    try {
      await onLogin(credentials)
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Não foi possível realizar o login.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  function handleRegisterClick(event) {
    if (onNavigateToRegister) {
      event.preventDefault()
      onNavigateToRegister()
    }
  }

  return (
    <AuthTemplate>
      <AuthCard
        bannerSrc="/banner-login.png"
        bannerAlt="Desenvolvedora trabalhando em um notebook com interface futurista CodeConnect"
        title="Login"
        subtitle="Boas-vindas! Faça seu login."
        socialAuth={
          <SocialAuthGroup
            onSocialLogin={onSocialLogin}
            disabled={isSubmitting}
          />
        }
        footer={
          <AuthFooterLink
            promptText="Ainda não tem conta?"
            linkText="Crie seu cadastro!"
            href="#cadastro"
            onLinkClick={handleRegisterClick}
            icon={<RegisterDocumentIcon />}
          />
        }
      >
        <LoginForm
          onSubmit={handleLoginSubmit}
          onForgotPassword={onForgotPassword}
          isSubmitting={isSubmitting}
          errorMessage={errorMessage}
          statusMessage={statusMessage}
        />
      </AuthCard>
    </AuthTemplate>
  )
}
