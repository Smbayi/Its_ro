import { motion } from 'framer-motion'
import SectionTitle from './SectionTitle'
import { useLoveCounter } from '../hooks/useLoveCounter'
import { config } from '../config'

function Unit({ value, label }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="glass min-w-[70px] flex-1 rounded-2xl px-3 py-4 text-center sm:min-w-[76px] sm:rounded-3xl sm:px-4 sm:py-5 md:min-w-[110px] md:flex-none md:px-6"
    >
      <div className="font-display text-2xl font-bold text-white sm:text-3xl md:text-5xl">
        {String(value).padStart(2, '0')}
      </div>
      <div className="mt-1 text-[10px] uppercase tracking-[0.15em] text-dore-soft sm:mt-2 sm:text-xs md:text-sm">
        {label}
      </div>
    </motion.div>
  )
}

export default function Counter() {
  const { days, hours, minutes, seconds } = useLoveCounter(config.startDate)

  return (
    <section className="section-pad">
      <SectionTitle
        eyebrow="Le temps"
        title="Depuis que tu es entrée dans ma vie..."
        subtitle="Chaque seconde compte. Modifie la date dans src/config.js."
      />

      <div className="mx-auto flex max-w-3xl flex-wrap items-stretch justify-center gap-2 sm:gap-3 md:gap-5">
        <Unit value={days} label="jours" />
        <Unit value={hours} label="heures" />
        <Unit value={minutes} label="minutes" />
        <Unit value={seconds} label="secondes" />
      </div>
    </section>
  )
}
