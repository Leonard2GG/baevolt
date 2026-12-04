import { motion, useReducedMotion } from 'framer-motion'
import { waLink } from '../data/whatsapp.js'
import { Icon } from './Icon.jsx'

const variants = {
  primary:
    'bg-teal-700 text-white shadow-sm hover:bg-teal-800 focus-visible:outline-teal-700',
  secondary:
    'border border-slate-200 bg-white text-slate-800 hover:border-teal-700 hover:text-teal-800 focus-visible:outline-teal-700',
  light:
    'bg-white text-teal-800 hover:bg-teal-50 focus-visible:outline-white',
}

export function WhatsAppCTA({
  label,
  message,
  variant = 'primary',
  className = '',
  labelClassName = '',
  showIcon = true,
  ...props
}) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.a
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${variants[variant]} ${className}`}
      href={waLink(message)}
      rel="noreferrer"
      target="_blank"
      whileHover={reduceMotion ? undefined : { y: -2 }}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      {...props}
    >
      {showIcon && <Icon name="whatsapp" className="size-5 shrink-0" />}
      <span className={labelClassName}>{label}</span>
    </motion.a>
  )
}
