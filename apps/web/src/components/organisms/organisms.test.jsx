import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { AuthCard } from './AuthCard'
import { LoginForm } from './LoginForm'
import { SocialAuthGroup } from './SocialAuthGroup'

describe('Organisms', () => {
  it('LoginForm valida campos obrigatórios e envia credenciais válidas', async () => {
    const user = userEvent.setup()
    const handleSubmit = vi.fn()
    const handleForgot = vi.fn()

    render(<LoginForm onSubmit={handleSubmit} onForgotPassword={handleForgot} />)

    await user.click(screen.getByRole('button', { name: /login/i }))
    expect(screen.getByText('Informe seu e-mail ou usuário.')).toBeInTheDocument()
    expect(screen.getByText('Informe sua senha.')).toBeInTheDocument()
    expect(handleSubmit).not.toHaveBeenCalled()

    await user.type(screen.getByLabelText('Email ou usuário'), 'usuario123')
    await user.type(screen.getByLabelText('Senha'), 'segredo123')
    await user.click(screen.getByLabelText('Lembrar-me'))
    await user.click(screen.getByRole('button', { name: /login/i }))

    expect(handleSubmit).toHaveBeenCalledWith({
      identifier: 'usuario123',
      password: 'segredo123',
      rememberMe: false,
    })

    await user.click(screen.getByRole('link', { name: 'Esqueci a senha' }))
    expect(handleForgot).toHaveBeenCalledTimes(1)
  })

  it('LoginForm exibe estado de carregamento e mensagem de erro externa', () => {
    render(<LoginForm isSubmitting errorMessage="Credenciais inválidas." />)

    expect(screen.getByRole('alert')).toHaveTextContent('Credenciais inválidas.')
    expect(screen.getByLabelText('Email ou usuário')).toBeDisabled()
    expect(screen.getByRole('button', { name: /entrando/i })).toBeDisabled()
  })

  it('SocialAuthGroup renderiza Github e Gmail e dispara provedor selecionado', async () => {
    const user = userEvent.setup()
    const handleSocialLogin = vi.fn()

    render(<SocialAuthGroup onSocialLogin={handleSocialLogin} />)

    await user.click(screen.getByRole('button', { name: 'Entrar com Github' }))
    await user.click(screen.getByRole('button', { name: 'Entrar com Gmail' }))

    expect(handleSocialLogin).toHaveBeenNthCalledWith(1, 'github')
    expect(handleSocialLogin).toHaveBeenNthCalledWith(2, 'gmail')
  })

  it('AuthCard permite reuso com banner, título e conteúdo customizados', () => {
    render(
      <AuthCard
        bannerSrc="/banner-cadastro.png"
        bannerAlt="Banner cadastro"
        title="Cadastro"
        subtitle="Crie sua conta."
        footer={<span>Rodapé customizado</span>}
      >
        <form aria-label="Formulário customizado" />
      </AuthCard>,
    )

    expect(screen.getByRole('heading', { name: 'Cadastro' })).toBeInTheDocument()
    expect(screen.getByText('Crie sua conta.')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Banner cadastro' })).toHaveAttribute(
      'src',
      '/banner-cadastro.png',
    )
    expect(screen.getByRole('form', { name: 'Formulário customizado' })).toBeInTheDocument()
    expect(screen.getByText('Rodapé customizado')).toBeInTheDocument()
  })
})
