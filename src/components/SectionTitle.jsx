import { motion } from 'framer-motion'

export default function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7 }}
      className="mb-12 text-center md:mb-16"
    >
      {eyebrow && (
        <p className="mb-3 font-script text-3xl text-dore-light md:text-4xl">{eyebrow}</p>
      )}
      <h2 className="font-display text-3xl font-bold text-white md:text-5xl">{title}</h2>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl font-body text-base text-rose-soft/90 md:text-lg">
          {subtitle}
        </p>
      )}
      <div className="mx-auto mt-6 h-px w-28 bg-gradient-to-r from-transparent via-dore-rich to-transparent" />
    </motion.div>
  )
}
