import { content } from '../data/content.js'

export function Footer() {
  const section = content.footer

  return (
    <footer className="bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
        <div>
          <a
            className="font-bold tracking-tight text-slate-800"
            href="#inicio"
          >
            {section.brand}
          </a>
          <p className="mt-1 text-xs text-slate-500">{section.note}</p>
        </div>
        <nav aria-label="Enlaces del pie de página" className="flex gap-5">
          {section.links.map((link) => (
            <a
              className="text-xs font-medium text-slate-600 hover:text-teal-800"
              href={link.href}
              key={link.href}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
