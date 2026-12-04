import { useState } from 'react'
import { content } from '../data/content.js'
import { Icon } from './Icon.jsx'
import { WhatsAppCTA } from './WhatsAppCTA.jsx'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-3 sm:px-8 lg:px-10">
        <a
          aria-label={`${content.header.brand}, ir al inicio`}
          className="flex shrink-0 items-center gap-2 font-bold tracking-tight text-slate-800"
          href="#inicio"
        >
          <span className="grid size-9 place-items-center rounded-xl bg-teal-700 text-white">
            <Icon name="sun" className="size-5" />
          </span>
          <span className="text-sm sm:text-base">{content.header.brand}</span>
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-8 md:flex"
        >
          {content.header.links.map((link) => (
            <a
              className="text-sm font-medium text-slate-600 transition-colors hover:text-teal-800"
              href={link.href}
              key={link.href}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <WhatsAppCTA
            className="size-10 min-h-10 !px-0 !py-0 sm:size-auto sm:!px-4 sm:!py-2"
            labelClassName="sr-only sm:not-sr-only"
            label={content.header.cta.label}
            message={content.header.cta.message}
          />
          <button
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            aria-label={
              menuOpen
                ? content.header.closeMenuLabel
                : content.header.openMenuLabel
            }
            className="grid size-10 place-items-center rounded-full border border-slate-200 text-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <Icon
              className="size-5"
              name={menuOpen ? 'close' : 'menu'}
            />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Navegación móvil"
          className="border-t border-slate-100 bg-white px-5 py-3 md:hidden"
          id="mobile-navigation"
        >
          <ul className="mx-auto flex max-w-7xl flex-col gap-1">
            {content.header.links.map((link) => (
              <li key={link.href}>
                <a
                  className="block rounded-xl px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
