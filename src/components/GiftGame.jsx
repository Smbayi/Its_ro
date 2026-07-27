import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionTitle from './SectionTitle'
import { burstHearts } from '../utils/confetti'

const gifts = [
  { id: 'flower', emoji: '🌹', label: 'Fleur' },
  { id: 'chocolate', emoji: '🍫', label: 'Chocolat' },
  { id: 'jewel', emoji: '💍', label: 'Bijou' },
  { id: 'hug', emoji: '❤️', label: 'Un énorme câlin' },
]

export default function GiftGame() {
  const [chosen, setChosen] = useState(null)

  const choose = (gift) => {
    setChosen(gift)
    burstHearts(0.5, 0.55)
  }

  return (
    <section className="section-pad">
      <SectionTitle
        eyebrow="Deuxième jeu"
        title="Quel cadeau choisirais-tu ?"
        subtitle="Choisis avec ton cœur… il n’y a pas de mauvais choix."
      />

      <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {gifts.map((gift) => (
          <motion.button
            key={gift.id}
            type="button"
            whileHover={{ y: -8, scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => choose(gift)}
            className={`glass rounded-3xl p-6 text-center transition ${
              chosen?.id === gift.id ? 'ring-2 ring-dore-rich shadow-gold' : ''
            }`}
          >
            <div className="mb-3 text-5xl">{gift.emoji}</div>
            <p className="font-display text-xl text-white">{gift.label}</p>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {chosen && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mx-auto mt-10 max-w-xl rounded-3xl border border-dore-rich/40 bg-white/15 p-8 text-center backdrop-blur-xl"
          >
            <p className="font-display text-2xl text-white md:text-3xl">
              Très bon choix...
            </p>
            <p className="mt-4 font-body text-lg text-rose-soft">
              Mais mon cadeau préféré restera toujours ton sourire.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
