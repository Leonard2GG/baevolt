import { motion } from 'framer-motion'
import { content } from '../data/content.js'
import { useReveal } from '../hooks/useReveal.js'
import { Icon } from './Icon.jsx'
import { WhatsAppCTA } from './WhatsAppCTA.jsx'

export function Services() {
  const { fadeUp, stagger } = useReveal()
  const section = content.services

  return (
    <section
      aria-labelledby="services-title"
      className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24"
      id={section.id}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          className="max-w-2xl"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700 sm:text-sm">
            {section.eyebrow}
          </p>
          <h2
            className="mt-3 text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl"
            id="services-title"
          >
            {section.title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 md:text-lg">
            {section.description}
          </p>
        </motion.div>

        <motion.div
          className="mt-9 grid gap-4 md:grid-cols-2 md:gap-6 lg:mt-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
        >
          {section.items.map((service) => (
            <motion.article
              className="group rounded-3xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-[0_18px_45px_-30px_rgba(15,118,110,0.35)] sm:p-8"
              key={service.id}
              variants={fadeUp}
            >
              <div className="flex items-start justify-between gap-4">
                <span className="grid size-12 place-items-center rounded-2xl bg-teal-50 text-teal-700 transition-colors group-hover:bg-teal-700 group-hover:text-white">
                  <Icon name={service.icon} className="size-6" />
                </span>
                <span className="text-xs font-semibold tracking-widest text-slate-400">
                  {service.number}
                </span>
              </div>
              <h3 className="mt-7 text-xl font-bold tracking-tight text-slate-800 sm:text-2xl">
                {service.title}
              </h3>
              <p className="mt-3 max-w-lg text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
                {service.description}
              </p>
            </motion.article>
          ))}
        </motion.div>

        <div className="mt-8">
          <WhatsAppCTA
            label={section.cta.label}
            message={section.cta.message}
            variant="secondary"
          />
        </div>
      </div>
    </section>
  )
}
