import { TextLink } from '../atoms/TextLink'

/**
 * Rodapé de chamada secundária abaixo do login social (ex.: cadastro ou retorno ao login).
 */
export function AuthFooterLink({
  promptText,
  linkText,
  href = '#',
  onLinkClick,
  icon = null,
}) {
  return (
    <div className="flex flex-col items-center gap-1.5 text-center">
      <p className="m-0 text-sm text-cc-text">{promptText}</p>
      <TextLink
        href={href}
        onClick={onLinkClick}
        variant="accent"
        icon={icon}
      >
        {linkText}
      </TextLink>
    </div>
  )
}
