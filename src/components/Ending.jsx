import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { images } from '../data/images'
import { config } from '../config'

export default function Ending({ visible }) {
  const rain = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: `${(i * 4.2) % 100}%`,
        delay: (i % 8) * 0.35,
        duration: 6 + (i % 5),
        size: 14 + (i % 6) * 3,
      })),
    [],
  )

  if (!visible) return null

  const loopPhotos = images.length ? [...images, ...images, ...images] : []

  return (
    <section className="section-pad relative min-h-screen overflow-hidden">
      {rain.map((drop) => (
        <motion.span
          key={drop.id}
          className="pointer-events-none absolute text-rose-pastel"
          style={{ left: drop.left, top: '-10%', fontSize: drop.size }}
          animate={{ y: ['0vh', '120vh'], opacity: [0, 1, 1, 0], rotate: [0, 25, -15, 0] }}
          transition={{ duration: drop.duration, delay: drop.delay, repeat: Infinity, ease: 'linear' }}
        >
          ♥
        </motion.span>
      ))}

      {loopPhotos.length > 0 && (
        <div className="mb-12 overflow-hidden">
          <motion.div
            className="flex gap-4"
            animate={{ x: ['0%', '-33.33%'] }}
            transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          >
            {loopPhotos.map((img, i) => (
              <img
                key={`end-${img.id}-${i}`}
                src={img.src}
                alt={img.alt}
                className="h-40 w-32 rounded-2xl object-cover opacity-90 shadow-soft md:h-52 md:w-40"
              />
            ))}
          </motion.div>
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-3xl rounded-[2rem] border border-white/25 bg-white/10 p-8 text-center backdrop-blur-xl md:p-12"
      >
        <p className="font-display text-xl leading-relaxed text-white md:text-3xl">
          On dit que certaines histoires sont écrites dans les livres.
        </p>
        <p className="mt-4 font-display text-xl leading-relaxed text-rose-soft md:text-3xl">
          La nôtre mérite d’être écrite dans les étoiles.
        </p>
        <p className="mt-6 font-body text-lg text-dore-soft md:text-xl">
          J’espère que ceci n’est pas la fin...
          <br />
          Mais simplement le début d’un nouveau chapitre.
        </p>
        <p className="mt-8 font-script text-4xl text-rose-pastel md:text-5xl">
          Je t’aime, {config.herName}.
        </p>
        <p className="mt-6 font-handwritten text-2xl text-white">— {config.hisName} ❤️</p>
      </motion.div>
    </section>
  )
}
