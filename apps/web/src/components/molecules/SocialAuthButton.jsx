/**
 * Botão vertical para login com provedor social (ícone + nome do provedor).
 */
export function SocialAuthButton({
  provider,
  iconSrc,
  label,
  onClick,
  disabled = false,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={`Entrar com ${label}`}
      data-provider={provider}
      className="group flex cursor-pointer flex-col items-center gap-1.5 rounded-lg p-2 text-xs text-cc-muted transition hover:text-cc-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cc-accent disabled:cursor-not-allowed disabled:opacity-50"
    >
      <img
        src={iconSrc}
        alt=""
        aria-hidden="true"
        className="h-7 w-7 object-contain transition-transform group-hover:scale-105"
      />
      <span>{label}</span>
    </button>
  )
}
