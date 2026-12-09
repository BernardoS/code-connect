import { AuthBanner } from '../molecules/AuthBanner'

/**
 * Card estrutural de duas colunas para fluxos de autenticação (reutilizável entre login e cadastro).
 */
export function AuthCard({
  bannerSrc,
  bannerAlt,
  title,
  subtitle,
  children,
  socialAuth = null,
  footer = null,
}) {
  return (
    <section
      aria-labelledby="auth-card-title"
      className="w-full max-w-[996px] rounded-2xl bg-cc-surface p-6 shadow-2xl sm:p-10 md:p-12"
    >
      <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:gap-12">
        <AuthBanner
          src={bannerSrc}
          alt={bannerAlt}
          className="h-56 w-full md:h-full md:min-h-[480px]"
        />

        <div className="flex flex-col justify-center">
          <header className="mb-7">
            <h1
              id="auth-card-title"
              className="m-0 text-3xl font-semibold tracking-tight text-cc-text"
            >
              {title}
            </h1>
            {subtitle ? (
              <p className="mt-2 mb-0 text-lg text-cc-text">{subtitle}</p>
            ) : null}
          </header>

          {children}

          {socialAuth ? <div className="mt-7">{socialAuth}</div> : null}
          {footer ? <div className="mt-7">{footer}</div> : null}
        </div>
      </div>
    </section>
  )
}
