import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionTitle from './SectionTitle'
import { config } from '../config'

const letterText = `Ma chère Destiny,

Je sais que je ne suis pas parfait.

Comme tout être humain, je fais parfois des erreurs.

Mais une chose ne change jamais :
la place que tu occupes dans mon cœur.

Si aujourd'hui j'ai créé ce site, ce n'est pas simplement pour t'impressionner.

C'est parce que je voulais construire quelque chose qui montre le temps, l'attention et l'amour que j'ai mis pour te dire combien je suis sincèrement désolé.

Tu comptes énormément pour moi.

J'aimerais qu'on continue à écrire notre histoire ensemble.

Je te promets de faire des efforts, d'être plus attentif et de protéger ce que nous avons construit.

J'espère que tu accepteras mes excuses.

Je t'aime.

— Soleil ❤️`

export default function Letter() {
  const [opened, setOpened] = useState(false)

  return (
    <section className="section-pad">
      <SectionTitle
        eyebrow="Pour ton cœur"
        title="Une lettre pour toi"
        subtitle="Clique sur l’enveloppe pour la découvrir."
      />

      <div className="mx-auto flex max-w-3xl flex-col items-center">
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.button
              key="envelope"
              type="button"
              onClick={() => setOpened(true)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, rotateX: 40 }}
              whileHover={{ scale: 1.05, y: -6 }}
              whileTap={{ scale: 0.97 }}
              className="relative h-44 w-72 cursor-pointer perspective-1000"
              aria-label="Ouvrir la lettre"
            >
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-rouge-velvet to-rouge-deep shadow-glow" />
              <motion.div
                className="absolute inset-x-0 top-0 h-24 origin-top rounded-t-xl bg-gradient-to-br from-rose-blush to-rouge-deep"
                style={{ clipPath: 'polygon(0 0, 50% 70%, 100% 0)' }}
                animate={{ rotateX: [0, 8, 0] }}
                transition={{ duration: 2.4, repeat: Infinity }}
              />
              <div className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-dore-rich bg-dore-soft/90 text-rouge-deep shadow-gold">
                ❤️
              </div>
              <p className="absolute -bottom-10 left-0 right-0 text-center font-script text-2xl text-dore-soft">
                Pour {config.herName}
              </p>
            </motion.button>
          ) : (
            <motion.article
              key="letter"
              initial={{ opacity: 0, y: 40, rotateX: -20 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ type: 'spring', stiffness: 90, damping: 14 }}
              className="w-full rounded-[1.5rem] border border-dore-rich/30 bg-[#fff8f1] p-5 shadow-soft sm:p-6 md:p-10"
            >
              <div className="mb-4 text-center font-script text-4xl text-rouge-deep">Lettre d’amour</div>
              <pre className="whitespace-pre-wrap font-handwritten text-lg leading-relaxed text-rouge-wine sm:text-xl md:text-2xl">
                {letterText}
              </pre>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
