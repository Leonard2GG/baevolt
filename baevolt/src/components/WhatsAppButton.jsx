import { motion, useReducedMotion } from 'framer-motion'
import { content } from '../data/content.js'
import { waLink } from '../data/whatsapp.js'
import { Icon } from './Icon.jsx'

export function WhatsAppButton() {
  const reduceMotion = useReducedMotion()
  const button = content.whatsappButton

  return (
    <motion.a
      aria-label={button.ariaLabel}
      className="fixed right-4 z-50 inline-flex size-14 items-center justify-center gap-2 rounded-full bg-teal-700 p-0 text-white shadow-lg shadow-teal-900/20 transition-colors hover:bg-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 sm:right-6 sm:h-14 sm:w-auto sm:justify-start sm:px-5"
      href={waLink(button.message)}
      rel="noreferrer"
      style={{ bottom: 'calc(1rem + env(safe-area-inset-bottom))' }}
      target="_blank"
      animate={
        reduceMotion
          ? undefined
          : { scale: [1, 1.035, 1], transition: { duration: 2.8, repeat: Infinity } }
      }
      whileHover={reduceMotion ? undefined : { scale: 1.04 }}
      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
    >
      <Icon name="whatsapp" className="size-6" />
      <span className="hidden text-sm font-semibold sm:inline">
        {button.label}
      </span>
    </motion.a>
  )
}
