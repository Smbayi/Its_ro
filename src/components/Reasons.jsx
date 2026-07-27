import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionTitle from './SectionTitle'
import { reasons } from '../data/reasons'

export default function Reasons() {
  const [index, setIndex] = useState(0)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return undefined
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % reasons.length)
    }, 2000)
    return () => clearInterval(id)
  }, [running])

  return (
    <section className="section-pad">
      <SectionTitle
        eyebrow="Beaucoup d’amour"
        title="100 raisons… ou presque"
        subtitle="Une raison apparaît toutes les 2 secondes. Tu peux aussi avancer à ton rythme."
      />

      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6">
        {!running ? (
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setRunning(true)}
            className="rounded-full bg-gradient-to-r from-dore-rich to-rose-blush px-8 py-3 font-semibold text-white shadow-gold"
          >
            Révéler les raisons ✨
          </motion.button>
        ) : (
          <div className="relative flex min-h-[180px] w-full items-center justify-center overflow-hidden rounded-[2rem] border border-white/25 bg-white/10 p-8 text-center backdrop-blur-xl">
            <AnimatePresence mode="wait">
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -24, filter: 'blur(8px)' }}
                transition={{ duration: 0.5 }}
                className="font-display text-2xl text-white md:text-4xl"
              >
                {reasons[index]}
              </motion.p>
            </AnimatePresence>
            <p className="absolute bottom-4 text-sm text-dore-soft/80">
              {index + 1} / {reasons.length}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
