import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { config } from '../config'

export default function Hero() {
  const [showPardon, setShowPardon] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setShowPardon(true), 9000)
    return () => clearTimeout(t)
  }, [])

  return (
    <section className="section-pad flex min-h-[100svh] flex-col items-center justify-center text-center">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 120, damping: 14 }}
        className="mb-6 sm:mb-8"
      >
        <h1 className="font-display text-4xl font-bold tracking-wide text-white drop-shadow-glow sm:text-5xl md:text-7xl">
          <span className="text-rose-blush">❤️</span>{' '}
          <span className="golden-text">{config.herName.toUpperCase()}</span>{' '}
          <span className="text-rose-blush">❤️</span>
        </h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="glass w-full max-w-2xl rounded-3xl px-4 py-6 sm:px-6 sm:py-8 md:px-10 md:py-10"
      >
        <TypeAnimation
          sequence={[
            'Certaines personnes offrent des fleurs.',
            1200,
            'Certaines personnes offrent des fleurs.\n\nD\'autres écrivent des lettres.',
            1200,
            'Certaines personnes offrent des fleurs.\n\nD\'autres écrivent des lettres.\n\nMoi...',
            1000,
            'Certaines personnes offrent des fleurs.\n\nD\'autres écrivent des lettres.\n\nMoi...\n\nj\'ai décidé de coder tout un univers juste pour te dire une seule chose...',
            1500,
          ]}
          speed={45}
          style={{ whiteSpace: 'pre-line' }}
          className="font-display text-base leading-relaxed text-white/95 sm:text-lg md:text-2xl"
          cursor={false}
        />
      </motion.div>

      {showPardon && (
        <motion.p
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 140, damping: 12 }}
          className="mt-8 font-script text-4xl text-rose-pastel drop-shadow-glow sm:mt-10 sm:text-5xl md:text-7xl"
        >
          Pardonne-moi.
        </motion.p>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="mt-12 animate-bounce text-sm text-rose-soft/70 sm:mt-16 sm:text-base"
      >
        ↓ Déroule notre histoire
      </motion.div>
    </section>
  )
}
