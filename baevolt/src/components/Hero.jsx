import { motion } from 'framer-motion'
import { content } from '../data/content.js'
import { useReveal } from '../hooks/useReveal.js'
import { Icon } from './Icon.jsx'
import { WhatsAppCTA } from './WhatsAppCTA.jsx'

export function Hero() {
  const { fadeUp } = useReveal()
  const hero = content.hero

  return (
    <section
      aria-labelledby="hero-title"
      className="overflow-hidden bg-slate-50"
      id={hero.id}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-9 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1fr_0.95fr] lg:gap-16 lg:px-10 lg:py-20">
        <motion.div
          className="relative z-10"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-teal-800 sm:text-sm">
            {hero.eyebrow}
          </p>
          <h1
            className="max-w-2xl text-4xl font-bold leading-[1.08] tracking-tight text-slate-800 sm:text-5xl lg:text-6xl"
            id="hero-title"
          >
            {hero.title}{' '}
            <span className="text-teal-700">{hero.titleAccent}</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 md:text-lg md:leading-8">
            {hero.description}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <WhatsAppCTA
              label={hero.cta.label}
              message={hero.cta.message}
            />
            <a
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              href={hero.secondaryCta.href}
            >
              {hero.secondaryCta.label}
              <Icon name="arrow" className="size-4" />
            </a>
          </div>
          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-500 sm:text-sm">
            {hero.points.map((point) => (
              <li className="inline-flex items-center gap-2" key={point}>
                <span className="size-1.5 rounded-full bg-teal-600" />
                {point}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-xl"
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.1 }}
          variants={fadeUp}
        >
          <div className="absolute -right-8 -top-8 size-36 rounded-full bg-amber-100/70 blur-3xl sm:size-52" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white bg-white shadow-[0_24px_70px_-35px_rgba(15,118,110,0.28)]">
            <img
              alt={hero.image.alt}
              className="aspect-[1.2] w-full object-cover"
              height={hero.image.height}
              loading={hero.image.loading}
              src={hero.image.src}
              width={hero.image.width}
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
