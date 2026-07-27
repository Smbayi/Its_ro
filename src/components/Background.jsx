import { useMemo } from 'react'
import { motion } from 'framer-motion'

function randomBetween(min, max) {
  return Math.random() * (max - min) + min
}

export default function Background({ intensity = 1 }) {
  const particles = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        left: `${randomBetween(0, 100)}%`,
        size: randomBetween(2, 6),
        delay: randomBetween(0, 8),
        duration: randomBetween(8, 18),
        opacity: randomBetween(0.2, 0.7),
      })),
    [],
  )

  const hearts = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: `${randomBetween(2, 98)}%`,
        size: randomBetween(10, 22),
        delay: randomBetween(0, 10),
        duration: randomBetween(12, 22),
        opacity: randomBetween(0.15, 0.45) * intensity,
      })),
    [intensity],
  )

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#4a1530_0%,_#1a0610_45%,_#0d0308_100%)]" />
      <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-rose-blush/30 blur-[100px]" />
      <div className="absolute -right-16 top-1/3 h-96 w-96 rounded-full bg-dore-rich/20 blur-[120px]" />
      <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-rouge-velvet/25 blur-[110px]" />

      {particles.map((p) => (
        <motion.span
          key={`p-${p.id}`}
          className="absolute rounded-full bg-dore-soft"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            bottom: '-10px',
            boxShadow: '0 0 10px rgba(245, 230, 200, 0.8)',
          }}
          animate={{ y: [0, -1100], opacity: [0, p.opacity, 0] }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}

      {hearts.map((h) => (
        <motion.span
          key={`h-${h.id}`}
          className="absolute select-none text-rose-pastel"
          style={{
            left: h.left,
            fontSize: h.size,
            opacity: h.opacity,
            bottom: '-40px',
          }}
          animate={{
            y: [0, -1200],
            x: [0, 30, -20, 10, 0],
            rotate: [0, 15, -10, 0],
            opacity: [0, h.opacity, 0],
          }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        >
          ♥
        </motion.span>
      ))}
    </div>
  )
}
