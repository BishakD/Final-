import { motion, useReducedMotion } from 'framer-motion'

export default function Reveal({ children, className = '', delay = 0, direction = 'up', amount = 0.2 }) {
  const reduceMotion = useReducedMotion()
  const offsets = { up: [0, 34], down: [0, -34], left: [36, 0], right: [-36, 0], none: [0, 0] }
  const [x, y] = offsets[direction] || offsets.up

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: reduceMotion ? 0 : 0.9, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
