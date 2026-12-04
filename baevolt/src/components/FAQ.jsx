import { useState } from 'react'
import { motion } from 'framer-motion'
import { content } from '../data/content.js'
import { useReveal } from '../hooks/useReveal.js'
import { Icon } from './Icon.jsx'

export function FAQ() {
  const [expandedId, setExpandedId] = useState(null)
  const { fadeUp, stagger } = useReveal()
  const section = content.faq

  return (
    <section
      aria-labelledby="faq-title"
      className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24"
      id={section.id}
    >
      <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-10">
        <motion.div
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
            id="faq-title"
          >
            {section.title}
          </h2>
        </motion.div>

        <motion.div
          className="divide-y divide-slate-200 border-y border-slate-200"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={stagger}
        >
          {section.items.map((item) => {
            const isExpanded = expandedId === item.id
            const panelId = `faq-answer-${item.id}`

            return (
              <motion.div key={item.id} variants={fadeUp}>
                <h3>
                  <button
                    aria-controls={panelId}
                    aria-expanded={isExpanded}
                    className="flex min-h-16 w-full items-center justify-between gap-4 py-4 text-left text-sm font-semibold text-slate-800 sm:text-base"
                    onClick={() =>
                      setExpandedId(isExpanded ? null : item.id)
                    }
                    type="button"
                  >
                    {item.question}
                    <Icon
                      className={`size-5 shrink-0 text-teal-700 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                      name="chevron"
                    />
                  </button>
                </h3>
                <div
                  className="pb-5 pr-8 text-sm leading-6 text-slate-600"
                  hidden={!isExpanded}
                  id={panelId}
                >
                  {item.answer}
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
