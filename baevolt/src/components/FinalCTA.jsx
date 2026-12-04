import { motion } from 'framer-motion'
import { content } from '../data/content.js'
import { useReveal } from '../hooks/useReveal.js'
import { WhatsAppCTA } from './WhatsAppCTA.jsx'

export function FinalCTA() {
  const { fadeUp } = useReveal()
  const section = content.finalCta

  return (
    <section
      aria-labelledby="final-cta-title"
      className="scroll-mt-24 bg-teal-800 px-5 py-14 sm:px-8 sm:py-16 lg:px-10"
      id={section.id}
    >
      <motion.div
        className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 md:flex-row md:items-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeUp}
      >
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-100 sm:text-sm">
            {section.eyebrow}
          </p>
          <h2
            className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl"
            id="final-cta-title"
          >
            {section.title}
          </h2>
          <p className="mt-3 text-base leading-7 text-teal-50">
            {section.description}
          </p>
        </div>
        <WhatsAppCTA
          className="shrink-0"
          label={section.cta.label}
          message={section.cta.message}
          variant="light"
        />
      </motion.div>
    </section>
  )
}
