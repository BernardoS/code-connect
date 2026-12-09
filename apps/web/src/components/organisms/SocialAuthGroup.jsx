import { Divider } from '../atoms/Divider'
import { SocialAuthButton } from '../molecules/SocialAuthButton'

const DEFAULT_PROVIDERS = [
  { id: 'github', label: 'Github', iconSrc: '/Github.svg' },
  { id: 'gmail', label: 'Gmail', iconSrc: '/Google.svg' },
]

/**
 * Grupo de autenticação com contas sociais, reutilizável em login e cadastro.
 */
export function SocialAuthGroup({
  title = 'ou entre com outras contas',
  providers = DEFAULT_PROVIDERS,
  onSocialLogin,
  disabled = false,
}) {
  return (
    <section aria-label="Autenticação social" className="flex flex-col gap-4">
      <Divider text={title} />
      <div className="flex items-center justify-center gap-6">
        {providers.map((provider) => (
          <SocialAuthButton
            key={provider.id}
            provider={provider.id}
            iconSrc={provider.iconSrc}
            label={provider.label}
            disabled={disabled}
            onClick={() => onSocialLogin?.(provider.id)}
          />
        ))}
      </div>
    </section>
  )
}
