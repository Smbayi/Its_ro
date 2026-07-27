import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionTitle from './SectionTitle'
import { config } from '../config'
import { burstHearts, megaCelebration } from '../utils/confetti'

function randomHeart() {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    x: Math.random() * 80 + 5,
    y: Math.random() * 60 + 10,
  }
}

export default function HeartGame() {
  const [score, setScore] = useState(0)
  const [hearts, setHearts] = useState([])
  const [won, setWon] = useState(false)
  const target = config.heartGameTarget
  const points = config.heartGamePointsPerClick

  useEffect(() => {
    if (won) return undefined
    const id = setInterval(() => {
      setHearts((prev) => {
        const next = [...prev, randomHeart()]
        return next.slice(-6)
      })
    }, 900)
    return () => clearInterval(id)
  }, [won])

  const catchHeart = useCallback(
    (id, event) => {
      if (won) return
      const rect = event.currentTarget.getBoundingClientRect()
      const x = (rect.left + rect.width / 2) / window.innerWidth
      const y = (rect.top + rect.height / 2) / window.innerHeight
      burstHearts(x, y)

      setHearts((prev) => prev.filter((h) => h.id !== id))
      setScore((prev) => {
        const next = Math.min(target, prev + points)
        if (next >= target) {
          setWon(true)
          megaCelebration()
        }
        return next
      })
    },
    [points, target, won],
  )

  return (
    <section className="section-pad">
      <SectionTitle
        eyebrow="Mini-jeu"
        title="Retrouve mon cœur ❤️"
        subtitle="Clique sur les cœurs qui apparaissent. À 100 points, un morceau de mon cœur se répare."
      />

      <div className="mx-auto max-w-3xl">
        <div className="mb-4 flex flex-col gap-3 text-white sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <p className="shrink-0 font-display text-lg sm:text-xl">
            Score : <span className="text-dore-light">{score}</span> / {target}
          </p>
          <div className="h-3 w-full overflow-hidden rounded-full bg-white/15">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-rose-blush to-dore-rich"
              animate={{ width: `${(score / target) * 100}%` }}
            />
          </div>
        </div>

        <div className="relative h-[320px] overflow-hidden rounded-[1.5rem] border border-white/25 bg-gradient-to-b from-rouge-wine/40 to-black/40 shadow-soft backdrop-blur-xl touch-manipulation sm:h-[380px] sm:rounded-[2rem] md:h-[420px]">
          {!won &&
            hearts.map((heart) => (
              <motion.button
                key={heart.id}
                type="button"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [1, 1.15, 1], opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.45 }}
                onClick={(e) => catchHeart(heart.id, e)}
                className="absolute flex h-14 w-14 items-center justify-center text-4xl drop-shadow-glow transition active:scale-125 md:h-16 md:w-16 md:text-5xl"
                style={{ left: `${heart.x}%`, top: `${heart.y}%` }}
                aria-label="Attraper un cœur"
              >
                ❤️
              </motion.button>
            ))}

          <AnimatePresence>
            {won && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 flex items-center justify-center bg-black/40 p-6 text-center backdrop-blur-sm"
              >
                <p className="font-display text-2xl text-white md:text-4xl">
                  Tu viens de réparer un morceau de mon cœur ❤️
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
