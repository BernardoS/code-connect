import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { BackgroundChain } from './BackgroundChain'
import { Button } from './Button'
import { Checkbox } from './Checkbox'
import { Divider } from './Divider'
import { Input } from './Input'
import { Label } from './Label'
import { TextLink } from './TextLink'

describe('Atoms', () => {
  it('Button renderiza conteúdo, ícone e respeita estados loading/disabled', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()

    const { rerender } = render(
      <Button icon="→" onClick={handleClick}>
        Login
      </Button>,
    )

    const button = screen.getByRole('button', { name: /login/i })
    expect(button).toBeEnabled()
    expect(screen.getByText('→')).toBeInTheDocument()

    await user.click(button)
    expect(handleClick).toHaveBeenCalledTimes(1)

    rerender(
      <Button icon="→" loading onClick={handleClick}>
        Entrando...
      </Button>,
    )

    expect(screen.getByRole('button', { name: /entrando/i })).toBeDisabled()
    expect(screen.queryByText('→')).not.toBeInTheDocument()
  })

  it('Input e Label conectam pelo htmlFor e refletem estado de erro', async () => {
    const user = userEvent.setup()
    render(
      <div>
        <Label htmlFor="email-input">Email</Label>
        <Input id="email-input" placeholder="usuario123" hasError />
      </div>,
    )

    const input = screen.getByLabelText('Email')
    expect(input).toHaveAttribute('aria-invalid', 'true')

    await user.type(input, 'dev@codeconnect.dev')
    expect(input).toHaveValue('dev@codeconnect.dev')
  })

  it('Checkbox alterna seleção ao clicar no rótulo', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()

    render(<Checkbox id="remember" label="Lembrar-me" checked={false} onChange={handleChange} />)

    await user.click(screen.getByLabelText('Lembrar-me'))
    expect(handleChange).toHaveBeenCalledTimes(1)
  })

  it('TextLink e Divider renderizam texto e papel acessível', () => {
    render(
      <div>
        <TextLink href="#recuperar">Esqueci a senha</TextLink>
        <Divider text="ou entre com outras contas" />
        <BackgroundChain />
      </div>,
    )

    expect(screen.getByRole('link', { name: 'Esqueci a senha' })).toHaveAttribute('href', '#recuperar')
    expect(screen.getByRole('separator')).toHaveTextContent('ou entre com outras contas')
  })
})
