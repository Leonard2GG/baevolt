import { motion } from 'framer-motion'
import { content } from '../data/content.js'
import { useReveal } from '../hooks/useReveal.js'

export function Process() {
  const { fadeUp, stagger } = useReveal()
  const section = content.process

  return (
    <section
      aria-labelledby="process-title"
      className="scroll-mt-24 bg-slate-50 py-16 sm:py-20 lg:py-24"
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
            id="process-title"
          >
            {section.title}
          </h2>
        </motion.div>

        <motion.ol
          className="mt-8 grid gap-3 md:grid-cols-3 md:gap-5 lg:mt-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
        >
          {section.steps.map((step) => (
            <motion.li
              className="flex gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6"
              key={step.id}
              variants={fadeUp}
            >
              <span className="shrink-0 pt-0.5 text-sm font-bold tracking-widest text-teal-700">
                {step.number}
              </span>
              <div>
                <h3 className="font-bold tracking-tight text-slate-800">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {step.description}
                </p>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  )
}
