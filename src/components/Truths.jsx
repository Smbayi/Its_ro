import { motion } from 'framer-motion'
import SectionTitle from './SectionTitle'
import { truthCards } from '../data/truths'

export default function Truths() {
  return (
    <section className="section-pad">
      <SectionTitle
        eyebrow="Entre nous"
        title="Les petites vérités"
        subtitle="Des confessions douces, un peu drôles, et très sincères."
      />

      <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
        {truthCards.map((card, index) => (
          <motion.div
            key={card.text}
            initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: (index % 4) * 0.05 }}
            whileHover={{ scale: 1.02 }}
            className="glass-strong rounded-3xl p-6"
          >
            <div className="mb-3 text-3xl">{card.icon}</div>
            <p className="font-display text-xl text-white md:text-2xl">{card.text}</p>
            <p className="mt-2 text-dore-soft/90 italic">{card.note}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
