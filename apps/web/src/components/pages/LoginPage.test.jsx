import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { LoginPage } from './LoginPage'

describe('LoginPage', () => {
  it('renderiza todos os elementos visuais esperados da página de login', () => {
    render(<LoginPage />)

    expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument()
    expect(screen.getByText('Boas-vindas! Faça seu login.')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /codeconnect/i })).toHaveAttribute(
      'src',
      '/banner-login.png',
    )

    expect(screen.getByLabelText('Email ou usuário')).toBeInTheDocument()
    expect(screen.getByLabelText('Senha')).toBeInTheDocument()
    expect(screen.getByLabelText('Lembrar-me')).toBeChecked()
    expect(screen.getByRole('link', { name: 'Esqueci a senha' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument()

    expect(screen.getByText('ou entre com outras contas')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Entrar com Github' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Entrar com Gmail' })).toBeInTheDocument()
    expect(screen.getByText('Ainda não tem conta?')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Crie seu cadastro!' })).toBeInTheDocument()
  })

  it('valida envio local padrão e propaga erro quando onLogin falha', async () => {
    const user = userEvent.setup()
    const { rerender } = render(<LoginPage />)

    await user.type(screen.getByLabelText('Email ou usuário'), 'usuario123')
    await user.type(screen.getByLabelText('Senha'), '123456')
    await user.click(screen.getByRole('button', { name: /login/i }))

    expect(screen.getByRole('status')).toHaveTextContent(
      'Login validado para "usuario123".',
    )

    const failingLogin = vi.fn().mockRejectedValue(new Error('Falha ao autenticar'))
    rerender(<LoginPage onLogin={failingLogin} />)

    await user.click(screen.getByRole('button', { name: /login/i }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Falha ao autenticar')
  })

  it('aciona callbacks sociais e de navegação para cadastro', async () => {
    const user = userEvent.setup()
    const onSocialLogin = vi.fn()
    const onNavigateToRegister = vi.fn()

    render(
      <LoginPage
        onSocialLogin={onSocialLogin}
        onNavigateToRegister={onNavigateToRegister}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Entrar com Github' }))
    expect(onSocialLogin).toHaveBeenCalledWith('github')

    await user.click(screen.getByRole('link', { name: 'Crie seu cadastro!' }))
    expect(onNavigateToRegister).toHaveBeenCalledTimes(1)
  })
})
