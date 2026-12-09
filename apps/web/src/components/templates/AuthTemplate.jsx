import { BackgroundChain } from '../atoms/BackgroundChain'

/**
 * Template de página inteira para telas de autenticação com plano de fundo característico.
 */
export function AuthTemplate({ children }) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-cc-bg px-4 py-8 sm:px-8">
      <BackgroundChain className="absolute -top-14 left-[4%] h-80 w-64 text-[#0b1b22] opacity-85 sm:h-[420px] sm:w-[340px]" />
      <BackgroundChain className="absolute -bottom-16 right-[4%] h-80 w-64 text-[#0b1b22] opacity-85 sm:h-[420px] sm:w-[340px]" />

      <main className="relative z-10 flex w-full justify-center">
        {children}
      </main>
    </div>
  )
}
