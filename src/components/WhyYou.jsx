import { motion } from 'framer-motion'
import SectionTitle from './SectionTitle'
import { whyYouCards } from '../data/whyYou'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

const item = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55 } },
}

export default function WhyYou() {
  return (
    <section className="section-pad">
      <SectionTitle
        eyebrow="Pour toi"
        title="Pourquoi toi ?"
        subtitle="Douze raisons parmi des milliers… mais celles-ci, je voulais te les dire clairement."
      />

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {whyYouCards.map((card) => (
          <motion.article
            key={card.title}
            variants={item}
            whileHover={{ y: -8, scale: 1.02 }}
            className="glass group rounded-3xl p-6 transition"
          >
            <div className="mb-4 text-4xl transition group-hover:scale-110">{card.icon}</div>
            <h3 className="font-display text-2xl font-semibold text-white">{card.title}</h3>
            <p className="mt-3 text-rose-soft/90 leading-relaxed">{card.text}</p>
            <div className="mt-5 h-px w-16 bg-gradient-to-r from-dore-rich to-transparent opacity-70" />
          </motion.article>
        ))}
      </motion.div>
    </section>
  )
}
