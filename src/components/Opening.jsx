import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { softPetals } from '../utils/confetti'

export default function Opening({ onComplete, onStartMusic }) {
  const [phase, setPhase] = useState('dark') // dark | light | typing | curtains | done
  const [showTyping, setShowTyping] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('light'), 900)
    const t2 = setTimeout(() => {
      setPhase('typing')
      setShowTyping(true)
    }, 2200)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  const finishOpening = () => {
    setPhase('curtains')
    softPetals()
    softPetals()
    onStartMusic?.()
    setTimeout(() => {
      setPhase('done')
      onComplete?.()
    }, 2200)
  }

  if (phase === 'done') return null

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Lumière centrale */}
          <motion.div
            className="absolute h-[60vmax] w-[60vmax] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(255,182,200,0.55) 0%, rgba(201,162,39,0.18) 35%, transparent 70%)',
            }}
            initial={{ opacity: 0, scale: 0.3 }}
            animate={{
              opacity: phase === 'dark' ? 0 : 1,
              scale: phase === 'dark' ? 0.3 : 1.15,
            }}
            transition={{ duration: 2.2, ease: 'easeOut' }}
          />

          {/* Rideaux */}
          {(phase === 'curtains' || phase === 'done') && (
            <>
              <motion.div
                className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#2a0a16] via-[#5a1630] to-[#8b1e3f]"
                initial={{ x: 0 }}
                animate={{ x: '-105%' }}
                transition={{ duration: 1.8, ease: [0.65, 0, 0.35, 1] }}
              />
              <motion.div
                className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-[#2a0a16] via-[#5a1630] to-[#8b1e3f]"
                initial={{ x: 0 }}
                animate={{ x: '105%' }}
                transition={{ duration: 1.8, ease: [0.65, 0, 0.35, 1] }}
              />
            </>
          )}

          {showTyping && phase !== 'curtains' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative z-10 max-w-xl px-6 text-center"
            >
              <TypeAnimation
                sequence={[
                  'Bonjour Destiny...',
                  1400,
                  'Oui...',
                  900,
                  "C'est bien toi...",
                  1400,
                  "J'aimerais te raconter quelque chose...",
                  1600,
                  () => finishOpening(),
                ]}
                wrapper="p"
                cursor
                speed={40}
                className="font-display text-xl font-semibold leading-relaxed text-rose-soft drop-shadow-lg sm:text-2xl md:text-4xl"
              />
            </motion.div>
          )}

          {/* Pétales pendant l'ouverture */}
          {phase === 'curtains' &&
            Array.from({ length: 18 }).map((_, i) => (
              <motion.span
                key={i}
                className="absolute text-2xl"
                style={{ left: `${(i * 6) % 100}%`, top: '-10%' }}
                initial={{ y: 0, opacity: 1, rotate: 0 }}
                animate={{ y: '120vh', opacity: [1, 1, 0], rotate: 360 }}
                transition={{
                  duration: 2.4 + (i % 5) * 0.2,
                  delay: i * 0.05,
                  ease: 'easeIn',
                }}
              >
                🌸
              </motion.span>
            ))}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
