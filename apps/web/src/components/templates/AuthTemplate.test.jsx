import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AuthTemplate } from './AuthTemplate'

describe('AuthTemplate', () => {
  it('renderiza conteúdo dentro do elemento main', () => {
    render(
      <AuthTemplate>
        <div>Conteúdo de autenticação</div>
      </AuthTemplate>,
    )

    const main = screen.getByRole('main')
    expect(main).toHaveTextContent('Conteúdo de autenticação')
  })
})
