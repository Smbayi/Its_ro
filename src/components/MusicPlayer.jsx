import { motion } from 'framer-motion'
import { FaPause, FaPlay } from 'react-icons/fa'

export default function MusicPlayer({ isPlaying, onToggle }) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="fixed right-3 top-[max(0.75rem,env(safe-area-inset-top))] z-50 flex min-h-[48px] items-center gap-2 rounded-full border border-white/30 bg-white/20 px-3 py-2 text-sm font-semibold text-white shadow-soft backdrop-blur-xl transition hover:bg-white/30 sm:right-4 md:right-6 md:top-6 md:px-4"
      aria-label={isPlaying ? 'Pause la musique' : 'Lire la musique'}
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-rouge-deep/80 text-white">
        {isPlaying ? <FaPause size={12} /> : <FaPlay size={12} className="ml-0.5" />}
      </span>
      <span className="hidden sm:inline">{isPlaying ? 'Pause' : 'Lecture'}</span>
    </motion.button>
  )
}
