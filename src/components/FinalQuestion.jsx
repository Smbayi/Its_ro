import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { megaCelebration } from '../utils/confetti'
import { images } from '../data/images'
import { config } from '../config'

export default function FinalQuestion({ onAccepted, onJoyfulMusic }) {
  const [thinkPos, setThinkPos] = useState({ x: 0, y: 0 })
  const [message, setMessage] = useState('')
  const [accepted, setAccepted] = useState(false)

  const dodge = () => {
    const isMobile = window.innerWidth < 640
    const rangeX = isMobile ? 40 : 140
    const rangeY = isMobile ? 60 : 90
    const x = (Math.random() - 0.5) * rangeX
    const y = (Math.random() - 0.5) * rangeY
    setThinkPos({ x, y })
    setMessage('Prends ton temps... mais mon cœur vote déjà pour le OUI. ❤️')
  }

  const accept = () => {
    setAccepted(true)
    megaCelebration()
    onJoyfulMusic?.()
    setTimeout(() => onAccepted?.(), 2200)
  }

  return (
    <section className="section-pad">
      <div className="mx-auto max-w-3xl text-center">
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="mb-6 text-7xl"
        >
          ❤️
        </motion.div>

        <h2 className="font-display text-3xl font-bold text-white md:text-5xl">
          Est-ce que tu acceptes mes excuses ?
        </h2>

        {!accepted ? (
          <div className="relative mt-10 flex min-h-[200px] w-full flex-col items-center justify-center gap-4 overflow-hidden px-2 sm:mt-12 sm:min-h-[160px] sm:flex-row sm:gap-6">
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={accept}
              className="touch-btn w-full max-w-xs rounded-full bg-gradient-to-r from-rouge-deep via-rose-blush to-dore-rich px-8 py-4 text-lg font-bold text-white shadow-glow sm:w-auto sm:px-10"
            >
              ❤️ Oui
            </motion.button>

            <motion.button
              type="button"
              animate={{ x: thinkPos.x, y: thinkPos.y }}
              transition={{ type: 'spring', stiffness: 280, damping: 16 }}
              onClick={dodge}
              className="touch-btn w-full max-w-xs rounded-full border border-white/40 bg-white/15 px-6 py-4 text-base font-semibold text-white backdrop-blur-xl sm:w-auto sm:px-8 sm:text-lg"
            >
              🙈 Je réfléchis encore
            </motion.button>
          </div>
        ) : (
          <AcceptedMoment />
        )}

        <AnimatePresence>
          {message && !accepted && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-8 font-handwritten text-2xl text-dore-soft"
            >
              {message}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

function AcceptedMoment() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="mt-10 space-y-6"
    >
      <p className="font-script text-5xl text-rose-pastel md:text-7xl">MERCI {config.herName.toUpperCase()}</p>
      <p className="font-display text-xl text-white md:text-3xl">
        Tu viens de rendre {config.hisName} immensément heureux.
      </p>
      <p className="text-4xl">❤️</p>

      {images.length > 0 && (
        <div className="mt-8 flex gap-3 overflow-hidden">
          <motion.div
            className="flex gap-3"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          >
            {[...images, ...images].map((img, i) => (
              <img
                key={`${img.id}-${i}`}
                src={img.src}
                alt={img.alt}
                className="h-28 w-28 rounded-2xl object-cover shadow-soft md:h-36 md:w-36"
              />
            ))}
          </motion.div>
        </div>
      )}
    </motion.div>
  )
}
