import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { AuthBanner } from './AuthBanner'
import { AuthFooterLink } from './AuthFooterLink'
import { FormField } from './FormField'
import { SocialAuthButton } from './SocialAuthButton'

describe('Molecules', () => {
  it('FormField exibe rótulo, aceita digitação e mostra mensagem de erro', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()

    const { rerender } = render(
      <FormField
        id="username"
        label="Email ou usuário"
        value=""
        onChange={handleChange}
        placeholder="usuario123"
      />,
    )

    await user.type(screen.getByLabelText('Email ou usuário'), 'ana')
    expect(handleChange).toHaveBeenCalledTimes(3)

    rerender(
      <FormField
        id="username"
        label="Email ou usuário"
        value=""
        onChange={handleChange}
        error="Campo obrigatório"
      />,
    )

    expect(screen.getByRole('alert')).toHaveTextContent('Campo obrigatório')
    expect(screen.getByLabelText('Email ou usuário')).toHaveAttribute('aria-invalid', 'true')
  })

  it('SocialAuthButton renderiza ícone, rótulo e dispara clique', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()

    render(
      <SocialAuthButton
        provider="gmail"
        iconSrc="/Google.svg"
        label="Gmail"
        onClick={handleClick}
      />,
    )

    const button = screen.getByRole('button', { name: 'Entrar com Gmail' })
    expect(button.querySelector('img')).toHaveAttribute('src', '/Google.svg')

    await user.click(button)
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('AuthBanner e AuthFooterLink renderizam imagem e link de ação', async () => {
    const user = userEvent.setup()
    const handleLinkClick = vi.fn((e) => e.preventDefault())

    render(
      <div>
        <AuthBanner src="/banner-login.png" alt="Banner login" />
        <AuthFooterLink
          promptText="Ainda não tem conta?"
          linkText="Crie seu cadastro!"
          href="#cadastro"
          onLinkClick={handleLinkClick}
        />
      </div>,
    )

    expect(screen.getByRole('img', { name: 'Banner login' })).toHaveAttribute(
      'src',
      '/banner-login.png',
    )

    await user.click(screen.getByRole('link', { name: 'Crie seu cadastro!' }))
    expect(handleLinkClick).toHaveBeenCalledTimes(1)
  })
})
