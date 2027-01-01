import Link from 'next/link'
import { Logo } from './logo'
import { LanguageSwitch } from './language-switch'
import { getDictionary } from '@/content/dictionary'
import { href, type Locale } from '@/lib/i18n'

export function Header({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)
  const home = href(locale)
  const links = [
    { to: `${home}#courses`, label: t.nav.courses },
    { to: `${home}#certificate`, label: t.nav.certificate },
    { to: `${home}#about`, label: t.nav.about },
    { to: `${home}#faq`, label: t.nav.faq },
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 text-ink backdrop-blur-md print:hidden">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        {t.nav.skip}
      </a>
      {/* Below 360px wide (small phones) the logo, language switch and button only fit a little smaller */}
      <div className="wrap flex h-16 items-center justify-between gap-2 min-[22.5rem]:gap-4">
        <Link href={home} className="logo-link shrink-0 rounded-lg max-[22.5rem]:[&>span]:gap-1.5 max-[22.5rem]:[&>span]:text-lg">
          <Logo />
        </Link>
        <nav aria-label={t.nav.menu} className="hidden md:block">
          <ul className="flex items-center gap-6 text-[15px] font-semibold">
            {links.map((l) => (
              <li key={l.to}>
                <Link href={l.to} className="text-ink-soft underline-offset-[6px] transition-colors hover:text-ink hover:underline hover:decoration-bug hover:decoration-2">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1 min-[22.5rem]:gap-2 sm:gap-3">
          <LanguageSwitch locale={locale} label={t.lang.label} tone="ink" />
          <Link href={`${home}#courses`} className="btn btn-bug px-3 py-2.5 text-sm min-[22.5rem]:px-3.5 sm:px-4">
            {t.nav.enrol}
          </Link>
        </div>
      </div>
    </header>
  )
}
