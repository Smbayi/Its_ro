import confetti from 'canvas-confetti'

export function burstHearts(x = 0.5, y = 0.6) {
  const defaults = {
    spread: 360,
    ticks: 80,
    gravity: 0.8,
    decay: 0.94,
    startVelocity: 22,
    colors: ['#ff8fab', '#ff4d6d', '#c9a227', '#fff0f5', '#8b1e3f'],
    shapes: ['circle'],
    scalar: 1.1,
  }

  confetti({
    ...defaults,
    particleCount: 60,
    origin: { x, y },
  })
}

export function megaCelebration() {
  const duration = 4500
  const end = Date.now() + duration

  const frame = () => {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 70,
      origin: { x: 0, y: 0.7 },
      colors: ['#ff8fab', '#c9a227', '#ff4d6d', '#ffffff'],
    })
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 70,
      origin: { x: 1, y: 0.7 },
      colors: ['#ff8fab', '#c9a227', '#ff4d6d', '#ffffff'],
    })

    if (Date.now() < end) requestAnimationFrame(frame)
  }

  frame()

  setTimeout(() => {
    confetti({
      particleCount: 180,
      spread: 100,
      origin: { y: 0.55 },
      colors: ['#ff8fab', '#c9a227', '#8b1e3f', '#ffffff', '#ff4d6d'],
    })
  }, 400)
}

export function softPetals() {
  confetti({
    particleCount: 40,
    spread: 100,
    startVelocity: 18,
    gravity: 0.55,
    scalar: 1.2,
    colors: ['#ffb6c8', '#ff8fab', '#ffffff', '#f5e6c8'],
    origin: { y: 0 },
  })
}
