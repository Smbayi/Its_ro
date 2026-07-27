import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionTitle from './SectionTitle'

const results = [
  'Cette personne est incroyablement belle.',
  'Très gentille.',
  'Mérite toutes les attentions.',
  'Et mérite de recevoir beaucoup d’amour.',
]

export default function HeartDetector() {
  const [started, setStarted] = useState(false)
  const [progress, setProgress] = useState(0)
  const [status, setStatus] = useState('')
  const [done, setDone] = useState(false)
  const [visibleResults, setVisibleResults] = useState(0)

  useEffect(() => {
    if (!started || done) return undefined

    const statuses = [
      'Recherche en cours...',
      'Analyse...',
      'Analyse...',
      'Finalisation...',
    ]
    const id = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(100, p + 4)
        if (next >= 25 && next < 50) setStatus(statuses[1])
        else if (next >= 50 && next < 80) setStatus(statuses[2])
        else if (next >= 80 && next < 100) setStatus(statuses[3])
        else setStatus(statuses[0])

        if (next >= 100) {
          clearInterval(id)
          setDone(true)
        }
        return next
      })
    }, 120)

    return () => clearInterval(id)
  }, [started, done])

  useEffect(() => {
    if (!done) return undefined
    let i = 0
    const id = setInterval(() => {
      i += 1
      setVisibleResults(i)
      if (i >= results.length) clearInterval(id)
    }, 700)
    return () => clearInterval(id)
  }, [done])

  return (
    <section className="section-pad">
      <SectionTitle
        eyebrow="Troisième jeu"
        title="Analyse du cœur de Destiny..."
        subtitle="Un détecteur un peu magique, et totalement subjectif… en ta faveur."
      />

      <div className="mx-auto max-w-2xl rounded-[2rem] border border-white/25 bg-white/10 p-8 text-center shadow-soft backdrop-blur-xl">
        {!started && (
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              setStarted(true)
              setStatus('Recherche en cours...')
            }}
            className="rounded-full bg-gradient-to-r from-rouge-deep to-rose-blush px-8 py-3 font-semibold text-white shadow-glow"
          >
            Lancer l’analyse ❤️
          </motion.button>
        )}

        {started && !done && (
          <div>
            <p className="mb-4 font-display text-2xl text-white">{status}</p>
            <div className="h-4 overflow-hidden rounded-full bg-white/15">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-rose-pastel via-dore-rich to-rose-blush"
                animate={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-3 text-dore-soft">{progress}%</p>
          </div>
        )}

        <AnimatePresence>
          {done && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              <p className="font-script text-4xl text-dore-light">Résultat</p>
              {results.slice(0, visibleResults).map((line) => (
                <motion.p
                  key={line}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-display text-xl text-white md:text-2xl"
                >
                  ❤️ {line}
                </motion.p>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
